import { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Nuit de l'Info 2024",
    description: "Nuit de l'Info 2024 : Défi national de programmation.",
};

export default function Ndi2024() {
    return (
        <section className="projet">
            <h2 className="titre-section">Nuit de l'Info 2024 <span className="mis-en-avant-badge">⭐</span></h2>
            <p className="periode">5-6 Décembre 2024</p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Un défi national</h3>
                        <p className="description-a-propos">
                            La Nuit de l'Info réunit des étudiants de toute la France pour une nuit de programmation : une application web à développer du coucher au lever du soleil, sur un sujet dévoilé le soir même. L'édition 2024 était consacrée à l'ONG Race for Water.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Architecture & intégration</h3>
                        <p className="description-a-propos">
                            Je me suis occupé du développement front-end et de l'intégration. Le site est statique : HTML, CSS et JavaScript, sans back-end ni base de données. Nous avons fusionné nos travaux avec Git et GitHub tout au long de la nuit.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Une aventure humaine</h3>
                        <p className="description-a-propos">
                            L'interface est responsive et le site a été déployé à temps. J'y ai appris à prioriser l'essentiel et à communiquer dans l'urgence. Ce qui me reste surtout en tête, c'est l'ambiance de cette nuit blanche entre amis.
                        </p>
                    </div>

                    <ul className="liste-projets">
                        <li>Développement Front-end (HTML, CSS, JS)</li>
                        <li>Collaboration et gestion projet avec GitHub</li>
                    </ul>
                    <a className="bouton-action" href="https://ndi.faceoff.watch" target="_blank">Voir le site <FaExternalLinkAlt /></a>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">Web</span>
                <span className="etiquette">Hackathon</span>
                <span className="etiquette">Collaboration</span>
            </div>
        </section>
    );
}