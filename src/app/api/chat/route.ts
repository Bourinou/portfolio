import Anthropic from "@anthropic-ai/sdk";
import { CIBLES, HISTORIQUE_MAX, LONGUEUR_MAX_QUESTION, type MessageChat } from "@/lib/cibles";
import { CONSIGNES } from "@/lib/consignes";
import { compterDepense, compterQuestion } from "@/lib/limites";

export const maxDuration = 60;

const TAILLE_MAX_REQUETE = 20_000;
const LONGUEUR_MAX_REPONSE = 1_500;

const FORMAT = {
  type: "json_schema" as const,
  schema: {
    type: "object",
    properties: {
      cibles: { type: "array", items: { type: "string", enum: Object.keys(CIBLES) } },
      reponse: { type: "string" },
    },
    required: ["cibles", "reponse"],
    additionalProperties: false,
  },
};

const erreur = (message: string, status: number) => Response.json({ erreur: message }, { status });

// renvoie la conversation si elle est valide, sinon null
function lireMessages(corps: string): MessageChat[] | null {
  let messages: unknown;
  try {
    messages = JSON.parse(corps)?.messages;
  } catch {
    return null;
  }
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > HISTORIQUE_MAX) return null;

  const valide = messages.every((message, i) => {
    const role = i % 2 === 0 ? "user" : "assistant";
    const max = role === "user" ? LONGUEUR_MAX_QUESTION : LONGUEUR_MAX_REPONSE;
    return message?.role === role && typeof message.texte === "string"
      && message.texte.trim() !== "" && message.texte.length <= max;
  });
  return valide && messages.length % 2 === 1 ? messages : null;
}

function lireReponse(json: string) {
  const { reponse, cibles } = JSON.parse(json) as { reponse: string; cibles: string[] };
  if (typeof reponse !== "string" || !reponse.trim() || !Array.isArray(cibles)) throw new Error("réponse inattendue");
  const connues = [...new Set(cibles)].filter((cible) => Object.hasOwn(CIBLES, cible));
  return {
    reponse: reponse.trim().slice(0, LONGUEUR_MAX_REPONSE),
    // on ne peut montrer qu'une page à la fois
    cibles: connues.filter((cible) => CIBLES[cible].page === CIBLES[connues[0]].page).slice(0, 3),
  };
}

export async function POST(requete: Request) {
  // réservé aux pages du site
  const origine = requete.headers.get("origin");
  if (!origine || !URL.canParse(origine) || new URL(origine).host !== requete.headers.get("host")) {
    return erreur("Requête refusée.", 403);
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("Chat : ANTHROPIC_API_KEY n'est pas définie.");
    return erreur("Je fais une petite sieste, reviens plus tard !", 503);
  }

  const corps = await requete.text();
  const messages = corps.length <= TAILLE_MAX_REQUETE ? lireMessages(corps) : null;
  if (!messages) return erreur("Je n'ai pas compris ce message, tu peux reformuler ?", 400);

  // Vercel remplit lui-même cet en-tête, le visiteur ne peut pas le falsifier
  const visiteur = requete.headers.get("x-forwarded-for")?.split(",")[0].trim() || "inconnu";
  const refus = compterQuestion(visiteur);
  if (refus === "tranche") return erreur("Doucement, mes couettes s'emmêlent ! Réessaie dans quelques minutes.", 429);
  if (refus) return erreur("J'ai beaucoup parlé aujourd'hui, reviens me voir demain !", 429);

  try {
    const client = new Anthropic({ timeout: 25_000, maxRetries: 1 });
    const message = await client.beta.messages.create({
      model: "claude-sonnet-5-6",
      max_tokens: 3000,
      output_config: { effort: "low", format: FORMAT },
      system: [{ type: "text", text: CONSIGNES, cache_control: { type: "ephemeral" } }],
      messages: messages.map(({ role, texte }) => ({ role, content: texte })),
      // si un filtre de sécurité refuse à tort, un autre modèle prend le relais
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    });
    compterDepense(message.usage);

    if (message.stop_reason === "refusal") {
      return Response.json({ reponse: "Je préfère ne pas répondre à ça, mais demande-moi ce que tu veux sur Dimitri !", cibles: [] });
    }
    if (message.stop_reason !== "end_turn") throw new Error(`arrêt inattendu : ${message.stop_reason}`);

    const texte = message.content.findLast((bloc) => bloc.type === "text");
    return Response.json(lireReponse(texte?.text ?? ""));
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      console.error("Chat : limite de l'API Anthropic atteinte.");
      return erreur("Trop de monde me parle en même temps, réessaie dans une minute !", 503);
    }
    if (e instanceof Anthropic.APIError) console.error(`Chat : erreur API ${e.status}`, e.message);
    else console.error("Chat :", e);
    return erreur("Oups, je me suis pris les couettes dans le tapis. Réessaie !", 502);
  }
}
