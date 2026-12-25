// Endroits du site où l'assistant peut emmener le visiteur.
// Sans `selecteur`, l'élément visé est celui dont l'id est le nom de la cible.
interface Cible {
  page: string;
  description: string;
  selecteur?: string;
}

export const CIBLES: Record<string, Cible> = {
  accueil: { page: "/", selecteur: ".cadre-banniere", description: "bannière : nom, âge, études en cours" },
  "a-propos": { page: "/", description: "section À propos : parcours, motivations, sports et piano" },

  competences: { page: "/", selecteur: "#compétences", description: "toute la section Compétences" },
  "competence-versioning": { page: "/", description: "carte Git et GitHub" },
  "competence-bdd": { page: "/", description: "carte bases de données" },
  "competence-objet": { page: "/", description: "carte programmation objet (Java, JavaFX)" },
  "competence-front": { page: "/", description: "carte front-end" },
  "competence-back": { page: "/", description: "carte back-end (C++, PHP)" },
  "competence-communication": { page: "/", description: "carte communication" },

  formation: { page: "/", description: "toute la section Formation (études, école)" },
  "formation-but": { page: "/", description: "carte BUT Informatique, IUT de Montpellier" },
  "formation-bac": { page: "/", description: "carte baccalauréat" },

  experience: { page: "/", description: "section Expérience (stage chez Actia Railway)" },
  "page-actia": { page: "/experiences/actia-railway", selecteur: ".titre-section", description: "page détaillée du stage chez Actia Railway" },

  projets: { page: "/", description: "toute la section Projets" },
  "projet-mikutv": { page: "/", description: "carte Miku TV (télé modifiée)" },
  "projet-bourinoudownload": { page: "/", description: "carte BourinouDownload (partage de fichiers)" },
  "projet-ndi2026": { page: "/", description: "carte Nuit de l'Info 2026" },
  "projet-skills": { page: "/", description: "carte Skills pour agents IA" },
  "projet-venchrome": { page: "/", description: "carte Venchrome (extension Chrome)" },
  "projet-dearfawn": { page: "/", description: "carte Dear Fawn (jeu narratif 3D)" },
  "projet-exige": { page: "/", description: "carte Exige (jeu de gestion, API Symfony)" },
  "projet-pawtyparty": { page: "/", description: "carte Pawty Party (party game 3D)" },
  "projet-demos": { page: "/", description: "carte Demos (site de vote)" },
  "projet-ndi2024": { page: "/", description: "carte Nuit de l'Info 2024" },
  "projet-pokemon": { page: "/", description: "carte jeu de cartes Pokémon" },
  "projet-escapegame": { page: "/", description: "carte site Escape Game" },
  "page-mikutv": { page: "/projets/mikutv", selecteur: ".titre-section", description: "page détaillée Miku TV" },
  "page-bourinoudownload": { page: "/projets/bourinoudownload", selecteur: ".titre-section", description: "page détaillée BourinouDownload" },
  "page-ndi2026": { page: "/projets/ndi2026", selecteur: ".titre-section", description: "page détaillée Nuit de l'Info 2026" },
  "page-skills": { page: "/projets/skills", selecteur: ".titre-section", description: "page détaillée Skills pour agents IA" },
  "page-venchrome": { page: "/projets/venchrome", selecteur: ".titre-section", description: "page détaillée Venchrome" },
  "page-dearfawn": { page: "/projets/dearfawn", selecteur: ".titre-section", description: "page détaillée Dear Fawn" },
  "page-exige": { page: "/projets/exige", selecteur: ".titre-section", description: "page détaillée Exige" },
  "page-pawtyparty": { page: "/projets/pawtyparty", selecteur: ".titre-section", description: "page détaillée Pawty Party" },
  "page-demos": { page: "/projets/demos", selecteur: ".titre-section", description: "page détaillée Demos" },
  "page-ndi2024": { page: "/projets/ndi2024", selecteur: ".titre-section", description: "page détaillée Nuit de l'Info 2024" },
  "page-pokemon": { page: "/projets/pokemongame", selecteur: ".titre-section", description: "page détaillée jeu Pokémon" },
  "page-escapegame": { page: "/projets/escapegame", selecteur: ".titre-section", description: "page détaillée Escape Game" },

  passions: { page: "/", description: "toute la section Passions" },
  "passion-randonnee": { page: "/", description: "carte randonnée" },
  "passion-pc": { page: "/", description: "carte PC building" },
  "passion-cuisine": { page: "/", description: "carte cuisine" },
  "passion-vr": { page: "/", description: "carte réalité virtuelle / augmentée" },
  "passion-vocaloids": { page: "/", description: "carte Vocaloids et Hatsune Miku" },

  contacts: { page: "/", description: "toute la section Contact" },
  "contact-email": { page: "/", description: "carte email" },
  "contact-telephone": { page: "/", description: "carte téléphone" },
  "contact-linkedin": { page: "/", description: "carte LinkedIn" },
  "contact-github": { page: "/", description: "carte GitHub" },
  "contact-cv": { page: "/", description: "carte pour télécharger le CV" },
};

export const selecteurDe = (cible: string) => CIBLES[cible].selecteur ?? `#${cible}`;

// limites partagées entre la fenêtre de chat et la route /api/chat
export const LONGUEUR_MAX_QUESTION = 300;
export const HISTORIQUE_MAX = 21; // les 20 derniers messages et la nouvelle question (impair : commence et finit par une question)

export interface MessageChat {
  role: "user" | "assistant";
  texte: string;
}
