'use client';
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import { MdClose, MdDeleteOutline, MdSend } from "react-icons/md";
import { CIBLES, HISTORIQUE_MAX, LONGUEUR_MAX_QUESTION, selecteurDe, type MessageChat } from "@/lib/cibles";
import { effacerConversation, garderConversation, lireConversation } from "@/lib/conversation";
import MiniClaude from "./MiniClaude";
import "./Chat.css";

const BIENVENUE = "Coucou, moi c'est Clawdiku ! Pose-moi une question sur Dimitri et je t'emmène au bon endroit du site ♪";
const SUGGESTIONS = ["Où a étudié Dimitri ?", "Parle-moi de son stage", "Quels langages connaît-il ?"];
const DUREE_SURLIGNAGE = 5000;
const TAILLE_MIN = { largeur: 300, hauteur: 320 };

const sansSlashFinal = (chemin: string) => chemin.replace(/\/+$/, "") || "/";

export default function Chat() {
  const [ouvert, setOuvert] = useState(false);
  const [messages, setMessages] = useState<MessageChat[]>([]);
  const [saisie, setSaisie] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  // réponse affichée à côté de la mascotte quand la fenêtre se replie
  const [bulle, setBulle] = useState("");
  const [cibles, setCibles] = useState<string[]>([]);
  // taille choisie par le visiteur (le CSS l'empêche de dépasser l'écran)
  const [taille, setTaille] = useState<{ largeur: number; hauteur: number } | null>(null);

  const router = useRouter();
  const page = sansSlashFinal(usePathname());
  const fenetre = useRef<HTMLDivElement>(null);
  const fil = useRef<HTMLDivElement>(null);
  const champ = useRef<HTMLInputElement>(null);
  const mascotte = useRef<HTMLButtonElement>(null);

  // défile jusqu'aux cibles et les surligne, une fois sur la bonne page
  useEffect(() => {
    if (cibles.length === 0 || page !== CIBLES[cibles[0]].page) return;

    const elements = cibles
      .map((cible) => document.querySelector<HTMLElement>(selecteurDe(cible)))
      .filter((element) => element !== null);
    if (elements.length === 0) return;

    const premier = elements[0];
    const bas = Math.max(...elements.map((element) => element.getBoundingClientRect().bottom));
    const tropHaut = bas - premier.getBoundingClientRect().top > window.innerHeight * 0.5;
    premier.scrollIntoView({ behavior: "smooth", block: tropHaut ? "start" : "center" });
    elements.forEach((element) => element.classList.add("surligne"));

    const effacer = () => elements.forEach((element) => element.classList.remove("surligne"));
    // plus il y a de cartes, plus le visiteur a de temps pour les parcourir
    const minuteur = setTimeout(effacer, Math.max(DUREE_SURLIGNAGE, elements.length * 2000));
    return () => {
      clearTimeout(minuteur);
      effacer();
      // le visiteur quitte la page : on oublie les cibles pour ne pas l'y ramener
      setCibles((actuelles) => (actuelles === cibles ? [] : actuelles));
    };
  }, [cibles, page]);

  useEffect(() => {
    fil.current?.scrollTo({ top: fil.current.scrollHeight });
  }, [messages, enCours, erreur, ouvert]);

  useEffect(() => {
    // pas sur écran tactile : le clavier cacherait la discussion
    if (ouvert && window.matchMedia("(hover: hover)").matches) champ.current?.focus();
  }, [ouvert]);

  // les couettes s'agitent quand il réfléchit (changer la durée en CSS les ferait sauter)
  useEffect(() => {
    mascotte.current?.getAnimations({ subtree: true })
      .filter((animation) => (animation as CSSAnimation).animationName === "ondule")
      .forEach((animation) => animation.updatePlaybackRate(enCours ? 2 : 1));
  }, [enCours]);

  // supprime une conversation périmée dès la visite, même si le chat reste fermé
  useEffect(() => {
    lireConversation();
  }, []);

  const ouvrir = () => {
    if (messages.length === 0) setMessages(lireConversation());
    setBulle("");
    setOuvert(true);
  };

  const fermer = () => {
    setOuvert(false);
    setConfirmation(false);
    mascotte.current?.focus();
  };

  const effacer = () => {
    effacerConversation();
    setMessages([]);
    setErreur("");
    setConfirmation(false);
  };

  const redimensionner = (largeur: number, hauteur: number) => setTaille({
    largeur: Math.max(TAILLE_MIN.largeur, largeur),
    hauteur: Math.max(TAILLE_MIN.hauteur, hauteur),
  });

  // la fenêtre est ancrée en bas à droite : on l'agrandit depuis le coin opposé
  const tirerPoignee = (e: PointerEvent<HTMLButtonElement>) => {
    if (!fenetre.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { right, bottom } = fenetre.current.getBoundingClientRect();
    redimensionner(right - e.clientX, bottom - e.clientY);
  };

  const flechesPoignee = (e: KeyboardEvent) => {
    const pas = { ArrowLeft: [20, 0], ArrowRight: [-20, 0], ArrowUp: [0, 20], ArrowDown: [0, -20] }[e.key];
    if (!pas || !fenetre.current) return;
    e.preventDefault();
    redimensionner(fenetre.current.offsetWidth + pas[0], fenetre.current.offsetHeight + pas[1]);
  };

  // la fenêtre cacherait-elle une bonne partie de ce qu'on veut montrer ?
  const cacheraitLaCible = (cible: string) => {
    const cadre = fenetre.current?.getBoundingClientRect();
    if (!cadre) return false;
    const element = CIBLES[cible].page === page ? document.querySelector(selecteurDe(cible)) : null;
    const { left, right } = (element ?? document.documentElement).getBoundingClientRect();
    return Math.min(right, cadre.right) - Math.max(left, cadre.left) > (right - left) * 0.25;
  };

  const envoyer = async (question: string) => {
    const texte = question.trim();
    if (!texte || enCours) return;
    const conversation: MessageChat[] = [...messages, { role: "user", texte }];
    setMessages(conversation);
    setSaisie("");
    setErreur("");
    setEnCours(true);

    try {
      // slash final : évite la redirection de `trailingSlash`
      const retour = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation.slice(-HISTORIQUE_MAX) }),
      });
      const donnees = await retour.json();
      if (!retour.ok) throw new Error(donnees.erreur);

      const suite: MessageChat[] = [...conversation, { role: "assistant", texte: donnees.reponse }];
      setMessages(suite);
      garderConversation(suite);
      setCibles(donnees.cibles);
      const destination = donnees.cibles.length > 0 && CIBLES[donnees.cibles[0]].page;
      // l'adresse actuelle, car le visiteur a pu changer de page pendant l'attente
      if (destination && destination !== sansSlashFinal(window.location.pathname)) {
        router.push(destination, { scroll: false });
      }
      if (donnees.cibles.some(cacheraitLaCible)) {
        setBulle(donnees.reponse);
        setOuvert(false);
      }
    } catch (e) {
      // la question revient dans le champ pour pouvoir la renvoyer
      setMessages(messages);
      setSaisie(texte);
      const duServeur = e instanceof Error && !(e instanceof TypeError) && !(e instanceof SyntaxError) && e.message;
      setErreur(duServeur || "Je n'arrive pas à me connecter, réessaie dans un instant !");
    } finally {
      setEnCours(false);
    }
  };

  const soumettre = (e: FormEvent) => {
    e.preventDefault();
    envoyer(saisie);
  };

  return (
    <aside className="chat" aria-label="Assistant du portfolio" onKeyDown={(e) => e.key === "Escape" && ouvert && fermer()}>
      {ouvert && (
        <div
          className="fenetre-chat"
          ref={fenetre}
          role="dialog"
          aria-label="Discuter avec Clawdiku"
          style={taille ? { "--largeur": `${taille.largeur}px`, "--hauteur": `${taille.hauteur}px` } as CSSProperties : undefined}
        >
          <button
            type="button"
            className="poignee-chat"
            aria-label="Redimensionner la fenêtre (flèches du clavier)"
            title="Redimensionner"
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={tirerPoignee}
            onKeyDown={flechesPoignee}
          />
          <div className="entete-chat">
            <div>
              <p className="nom-chat">Clawdiku</p>
              <p className="mention-chat">IA propulsée par Claude, peut se tromper</p>
            </div>
            <div className="boutons-entete">
              {messages.length > 0 && (
                <button type="button" className="bouton-chat" onClick={() => setConfirmation(true)} disabled={enCours || confirmation} title="Effacer la conversation" aria-label="Effacer la conversation"><MdDeleteOutline /></button>
              )}
              <button type="button" className="bouton-chat" onClick={fermer} aria-label="Fermer la discussion"><MdClose /></button>
            </div>
          </div>

          <div className="fil-chat" ref={fil} aria-live="polite">
            <p className="message-chat assistant">{BIENVENUE}</p>
            {messages.map(({ role, texte }, i) => <p key={i} className={`message-chat ${role}`}>{texte}</p>)}
            {enCours && <p className="message-chat assistant attente" aria-label="Clawdiku réfléchit"><span /><span /><span /></p>}
            {erreur && <p className="message-chat assistant erreur">{erreur}</p>}
            {messages.length === 0 && !enCours && (
              <div className="suggestions-chat">
                {SUGGESTIONS.map((question) => (
                  <button key={question} type="button" onClick={() => envoyer(question)}>{question}</button>
                ))}
              </div>
            )}
          </div>

          {confirmation ? (
            <div className="confirmation-chat" role="alertdialog" aria-label="Effacer toute la conversation ?">
              <p>Effacer toute la conversation ?</p>
              <button type="button" onClick={() => setConfirmation(false)} autoFocus>Annuler</button>
              <button type="button" className="danger" onClick={effacer}>Effacer</button>
            </div>
          ) : <form className="saisie-chat" onSubmit={soumettre}>
            <input
              ref={champ}
              value={saisie}
              onChange={(e) => setSaisie(e.target.value)}
              maxLength={LONGUEUR_MAX_QUESTION}
              placeholder="Ta question sur Dimitri..."
              aria-label="Ta question sur Dimitri"
            />
            <button type="submit" className="bouton-chat" disabled={enCours || !saisie.trim()} aria-label="Envoyer"><MdSend /></button>
          </form>}
        </div>
      )}

      {!ouvert && bulle && (
        <div className="bulle-chat" role="status">
          <button type="button" className="texte-bulle" onClick={ouvrir} title="Continuer la discussion">{bulle}</button>
          <button type="button" className="bouton-chat" onClick={() => setBulle("")} aria-label="Fermer la réponse"><MdClose /></button>
        </div>
      )}

      <button
        type="button"
        ref={mascotte}
        className="mascotte-chat"
        onClick={ouvert ? fermer : ouvrir}
        aria-expanded={ouvert}
        aria-label={ouvert ? "Fermer la discussion" : "Poser une question à Clawdiku"}
      >
        {!ouvert && !bulle && <span className="invitation-chat">Une question ?</span>}
        <MiniClaude />
      </button>
    </aside>
  );
}
