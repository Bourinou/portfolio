import { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Skills pour agents IA",
    description: "Skills pour agents IA : organiser de gros projets et créer des vidéos 3D.",
};

export default function Skills() {
    return (
        <section className="projet">
            <h2 className="titre-section">Skills pour agents IA</h2>
            <p className="periode">Novembre - Décembre 2026 · Projet personnel</p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Des skills, c'est quoi ?</h3>
                        <p className="description-a-propos">
                            Des consignes et des scripts qui apprennent une méthode de travail à un agent IA de
                            développement. J'en ai publié deux ensembles sur GitHub, que j'utilise dans mes propres
                            projets.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>orchestration-skills</h3>
                        <p className="description-a-propos">
                            Pour les projets trop gros pour une seule session : l'objectif est découpé en petits plans,
                            chacun avec ses dépendances et un critère de fin vérifiable. Un orchestrateur lance ensuite
                            une session par plan et valide le résultat. Conçu pour Claude Code.
                        </p>
                        <a className="bouton-action" href="https://github.com/Bourinou/orchestration-skills" target="_blank">Voir le code <FaExternalLinkAlt /></a>
                    </div>

                    <div className="carte">
                        <h3>video-making</h3>
                        <p className="description-a-propos">
                            Des vidéos dont les images sont générées par du code : courtes animations 3D avec Blender,
                            leçons et histoires narrées. Pour les animations, des contrôles automatiques repèrent les
                            objets qui se traversent et les sauts de mouvement, et vérifient que le son dure autant que
                            l'image. Prévu pour Claude Code, Codex, Gemini CLI et d'autres agents.
                        </p>
                        <a className="bouton-action" href="https://github.com/Bourinou/video-making" target="_blank">Voir le code <FaExternalLinkAlt /></a>
                    </div>

                    <div className="carte">
                        <h3>Compétences développées</h3>
                        <p className="description-a-propos">
                            Compétences du BUT Informatique, parcours A, niveau 3 (3ᵉ année) :
                            C2 « Optimiser des applications » et C6 « Collaborer au sein d'une
                            équipe informatique ».
                        </p>
                        <ul className="liste-projets">
                            <li><strong>C2, AC 3 : choisir et utiliser des bibliothèques dédiées au domaine d'application.</strong> Blender et Three.js génèrent les images des vidéos, et des contrôles automatiques vérifient le résultat.</li>
                            <li><strong>C6, AC 4 : accompagner le management de projet informatique.</strong> La méthode découpe un projet en plans, avec leurs dépendances, un critère de fin et un suivi de l'avancement.</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">Agents IA</span>
                <span className="etiquette">Python</span>
                <span className="etiquette">Blender</span>
                <span className="etiquette">Three.js</span>
            </div>
        </section>
    );
}
