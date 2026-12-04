import { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Nuit de l'Info 2026",
    description: "Nuit de l'Info 2026 : Namib 121, le cockpit numérique de poche d'un explorateur dans le désert.",
};

export default function Ndi2026() {
    return (
        <section className="projet">
            <h2 className="titre-section">Nuit de l'Info 2026</h2>
            <p className="periode">3-4 Décembre 2026</p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Le sujet</h3>
                        <p className="description-a-propos">
                            Pour la 20e édition, le sujet de 2018 était rejoué : aider un explorateur seul dans le
                            désert du Namib. Notre équipe a réalisé Namib 121, son cockpit numérique de poche.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>L'application</h3>
                        <p className="description-a-propos">
                            Un verdict partir / attendre / rentrer, la liste du paquetage avant de sortir, les tâches
                            du camp avec des jauges énergie, eau et abri, une carte en 3D, des alertes (orage, serpent,
                            chaleur) et un SOS. Le QG suit la mission à distance, y compris en texte avec curl.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Technique & défis</h3>
                        <p className="description-a-propos">
                            Le site est écrit en TypeScript avec Vite, Three.js pour la 3D et un petit serveur PHP
                            pour l'état partagé, le tout couvert par des tests automatisés. Nous avons aussi relevé
                            5 défis de partenaires : qualité de code, site lisible avec curl, mascotte, casino et
                            casse-briques.
                        </p>
                    </div>

                    <ul className="liste-projets">
                        <li>Application web en TypeScript (Vite, Three.js)</li>
                        <li>5 défis de partenaires relevés</li>
                        <li>Collaboration avec GitHub (pull requests, intégration continue)</li>
                    </ul>
                    <a className="bouton-action" href="https://bourinou.github.io/NDI2026-Clawdies/" target="_blank">Voir le site <FaExternalLinkAlt /></a>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">TypeScript</span>
                <span className="etiquette">Three.js</span>
                <span className="etiquette">Hackathon</span>
            </div>
        </section>
    );
}
