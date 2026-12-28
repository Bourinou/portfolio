import { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Escape Game",
  description: "Escape Game : Premier site de première année.",
};


export default function EscapeGame() {
  return (
    <section className="projet">
      <h2 className="titre-section">Site Web Escape Game</h2>
      <p className="periode">2024 (Semestre 1) · Projet d'études</p>
      <div className="contenu-a-propos">
        <div className="details-projet">
          <div className="carte">
            <h3>Mes premiers pas</h3>
            <p className="description-a-propos">
                Mon tout premier site, au début du BUT Informatique. Seule consigne : uniquement du HTML et du CSS. Le but était d'apprendre à structurer et styliser une page, pas de créer un vrai système de jeu.
            </p>
          </div>

          <div className="carte">
            <h3>HTML & CSS pur</h3>
            <p className="description-a-propos">
                Pas de JavaScript, pas de framework, pas de base de données : du HTML5 sémantique, du CSS3 (sélecteurs, flexbox) et des liens entre les pages pour simuler l'avancée dans le jeu.
            </p>
          </div>

          <div className="carte">
            <h3>Apprentissage fondamental</h3>
            <p className="description-a-propos">
                Simple avec le recul, mais c'est là que j'ai pris l'habitude d'organiser mes fichiers et d'écrire du code propre. Un bon souvenir de mes débuts.
            </p>
          </div>

          <ul className="liste-projets">
            <li>HTML5, CSS3 : animations, responsive, transitions</li>
            <li>Création d’énigmes et parcours utilisateur interactif</li>
            <li>Ambiance graphique pensée pour l’immersion</li>
          </ul>
          <a className="bouton-action" href="https://bourinou.github.io/escapegame/" target="_blank">Voir le site <FaExternalLinkAlt /></a>
        </div>
      </div>
      <div className="etiquettes">
        <span className="etiquette">Web</span>
        <span className="etiquette">Statique</span>
        <span className="etiquette">UX</span>
      </div>
    </section>
  );
}