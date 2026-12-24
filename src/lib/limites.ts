// Limites d'utilisation du chat, gardées en mémoire. Chaque instance du serveur a
// ses propres compteurs, remis à zéro quand elle redémarre : le plafond garanti est
// la limite de dépense mensuelle réglée dans la console Anthropic.
const MINUTE = 60_000;
const TRANCHE = 10 * MINUTE;
const JOUR = 24 * 60 * MINUTE;

const PAR_TRANCHE = 20;
const PAR_JOUR = 60;

// 40 $ par mois au plus, répartis sur 31 jours
const BUDGET_PAR_JOUR = 40 / 31;

// tarifs de Claude Haiku 5.5, en dollars par token
const PRIX = { entree: 0.1e-6, ecritureCache: 0.125e-6, lectureCache: 0.01e-6, sortie: 0.5e-6 };

const parVisiteur = new Map<string, number[]>();
let depenses: { date: number; cout: number }[] = [];

export type Refus = "tranche" | "jour" | "budget";

// compte la question et renvoie null, ou renvoie la limite atteinte
export function compterQuestion(visiteur: string, maintenant = Date.now()): Refus | null {
  const recent = (date: number) => maintenant - date < JOUR;

  depenses = depenses.filter(({ date }) => recent(date));
  if (depenses.reduce((somme, { cout }) => somme + cout, 0) >= BUDGET_PAR_JOUR) return "budget";

  const dates = (parVisiteur.get(visiteur) ?? []).filter(recent);
  if (dates.length >= PAR_JOUR) return "jour";
  if (dates.filter((date) => maintenant - date < TRANCHE).length >= PAR_TRANCHE) return "tranche";

  // oublie les visiteurs inactifs pour que la mémoire ne grossisse pas
  for (const [cle, valeurs] of parVisiteur) {
    if (!valeurs.some(recent)) parVisiteur.delete(cle);
  }

  parVisiteur.set(visiteur, [...dates, maintenant]);
  return null;
}

interface Usage {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens: number | null;
  cache_read_input_tokens: number | null;
}

// ajoute le coût réel d'une réponse au budget du jour
export function compterDepense(usage: Usage, maintenant = Date.now()) {
  const cout = usage.input_tokens * PRIX.entree
    + (usage.cache_creation_input_tokens ?? 0) * PRIX.ecritureCache
    + (usage.cache_read_input_tokens ?? 0) * PRIX.lectureCache
    + usage.output_tokens * PRIX.sortie;
  depenses.push({ date: maintenant, cout });
}
