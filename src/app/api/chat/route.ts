import Anthropic from "@anthropic-ai/sdk";
import { CIBLES, HISTORIQUE_MAX, LONGUEUR_MAX_QUESTION, type MessageChat } from "@/lib/cibles";
import { CONSIGNES } from "@/lib/consignes";
import { compterDepense, compterQuestion } from "@/lib/limites";

export const maxDuration = 60;

const TAILLE_MAX_REQUETE = 30_000;
const LONGUEUR_MAX_REPONSE = 1_500;
const ORDRE = Object.keys(CIBLES);

const FORMAT = {
  type: "json_schema" as const,
  schema: {
    type: "object",
    properties: {
      cibles: { type: "array", items: { type: "string", enum: ORDRE } },
      reponse: { type: "string" },
    },
    required: ["cibles", "reponse"],
    additionalProperties: false,
  },
};

const QUOTA_EPUISE = "Mon quota de discussion est épuisé pour le moment, je ne peux plus répondre. "
  + "Tu peux continuer à explorer le site, ou écrire directement à Dimitri depuis la section Contact !";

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
    // on ne peut montrer qu'une page à la fois, dans l'ordre du site
    cibles: connues.filter((cible) => CIBLES[cible].page === CIBLES[connues[0]].page)
      .sort((a, b) => ORDRE.indexOf(a) - ORDRE.indexOf(b)),
  };
}

// plus de crédit, ou limite de dépense atteinte (la nôtre ou celle du compte)
function quotaEpuise(e: unknown) {
  if (!(e instanceof Anthropic.APIError)) return false;
  if (e.status === 402 || e.errorCode === "enforced_spend_limit_reached") return true;
  // ces deux cas arrivent en 400 sans code dédié : seul le message les distingue
  return e.status === 400 && /API usage limits|credit balance/i.test(e.apiMessage ?? e.message);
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

  // bourinou.dev passe par Cloudflare : Vercel ne voit alors que l'adresse de Cloudflare,
  // partagée entre visiteurs. En appelant Vercel directement, on peut falsifier l'en-tête
  // de Cloudflare, mais les limites totales s'appliquent quand même.
  const visiteur = requete.headers.get("cf-connecting-ip")
    ?? requete.headers.get("x-forwarded-for")?.split(",")[0].trim()
    ?? "inconnu";
  const refus = compterQuestion(visiteur);
  if (refus === "tranche") return erreur("Doucement, mes couettes s'emmêlent ! Réessaie dans quelques minutes.", 429);
  if (refus === "total") return erreur(QUOTA_EPUISE, 503);
  if (refus === "jour") return erreur("J'ai beaucoup parlé aujourd'hui, reviens me voir demain !", 429);

  try {
    const client = new Anthropic({ timeout: 25_000, maxRetries: 1 });
    const message = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 8000, // la réflexion compte dedans
      output_config: { effort: "high", format: FORMAT },
      system: [{ type: "text", text: CONSIGNES, cache_control: { type: "ephemeral" } }],
      messages: messages.map(({ role, texte }) => ({ role, content: texte })),
    });
    compterDepense(message.usage);

    if (message.stop_reason === "refusal") {
      return Response.json({ reponse: "Je préfère ne pas répondre à ça, mais demande-moi ce que tu veux sur Dimitri !", cibles: [] });
    }
    if (message.stop_reason !== "end_turn") throw new Error(`arrêt inattendu : ${message.stop_reason}`);

    const texte = message.content.findLast((bloc) => bloc.type === "text");
    return Response.json(lireReponse(texte?.text ?? ""));
  } catch (e) {
    if (quotaEpuise(e)) {
      console.error("Chat : crédit ou limite de dépense Anthropic épuisés.");
      return erreur(QUOTA_EPUISE, 503);
    }
    if (e instanceof Anthropic.RateLimitError) {
      console.error("Chat : limite de l'API Anthropic atteinte.");
      return erreur("Trop de monde me parle en même temps, réessaie dans une minute !", 503);
    }
    if (e instanceof Anthropic.APIError) console.error(`Chat : erreur API ${e.status}`, e.message);
    else console.error("Chat :", e);
    return erreur("Oups, je me suis pris les couettes dans le tapis. Réessaie !", 502);
  }
}
