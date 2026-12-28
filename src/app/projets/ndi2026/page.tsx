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
            <p className="periode">3-4 Décembre 2026 · Projet d'études</p>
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

                    <div className="carte">
                        <h3>Mon rôle</h3>
                        <p className="description-a-propos">
                            Dans notre équipe de cinq, j'ai coordonné le travail, découpé en
                            petits plans confiés à des agents IA, décidé de la direction
                            visuelle et hébergé le site sur mon compte étudiant.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Compétences développées</h3>
                        <p className="description-a-propos">
                            Compétences du BUT Informatique, parcours A, niveau 3 (3ᵉ année) :
                            C1 « Réaliser un développement d'application », C2 « Optimiser des
                            applications » et C6 « Collaborer au sein d'une équipe
                            informatique ».
                        </p>
                        <ul className="liste-projets">
                            <li><strong>C1, AC 3 : intégrer des solutions dans un environnement de production.</strong> Le site est déployé par une commande sur le serveur de l'IUT, puis vérifié par des tests lancés sur le site en ligne.</li>
                            <li><strong>C2, AC 3 : choisir et utiliser des bibliothèques dédiées au domaine d'application.</strong> Three.js affiche le cockpit et le désert en 3D, avec une version classique si la 3D ne marche pas.</li>
                            <li><strong>C6, AC 4 : accompagner le management de projet informatique.</strong> Jusqu'à quatre plans avançaient en parallèle, mais une seule fusion se faisait à la fois pour garder un site stable.</li>
                        </ul>
                    </div>

                    <ul className="liste-projets">
                        <li>Application web en TypeScript (Vite, Three.js)</li>
                        <li>5 défis de partenaires relevés</li>
                        <li>Collaboration avec GitHub (pull requests, intégration continue)</li>
                    </ul>
                    <a className="bouton-action" href="https://webinfo.iutmontp.univ-montp2.fr/~paped/NuitInfo/" target="_blank">Voir le site <FaExternalLinkAlt /></a>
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
