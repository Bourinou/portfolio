import type { MessageChat } from "./cibles";

// Garde la conversation dans le navigateur du visiteur, une semaine après le dernier message.
const CLE = "conversation-clawdiku";
const DUREE = 7 * 24 * 60 * 60 * 1000;
const MESSAGES_MAX = 100; // pair : des échanges complets

function estValide(messages: unknown): messages is MessageChat[] {
  return Array.isArray(messages) && messages.length % 2 === 0 && messages.every((message, i) =>
    message?.role === (i % 2 === 0 ? "user" : "assistant") && typeof message.texte === "string");
}

// le stockage peut être bloqué par le navigateur : le chat marche alors sans mémoire
export function lireConversation(): MessageChat[] {
  try {
    const { date, messages } = JSON.parse(localStorage.getItem(CLE) ?? "{}");
    if (Date.now() - date < DUREE && estValide(messages)) return messages;
  } catch { /* contenu illisible : on l'efface */ }
  effacerConversation();
  return [];
}

export function garderConversation(messages: MessageChat[]) {
  try {
    localStorage.setItem(CLE, JSON.stringify({ date: Date.now(), messages: messages.slice(-MESSAGES_MAX) }));
  } catch { /* stockage bloqué ou plein */ }
}

export function effacerConversation() {
  try {
    localStorage.removeItem(CLE);
  } catch { /* stockage bloqué */ }
}
