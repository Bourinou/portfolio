import { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Venchrome",
    description: "Venchrome : extension Chrome qui affiche son activité web sur Discord.",
};

export default function Venchrome() {
    return (
        <section className="projet">
            <h2 className="titre-section">Venchrome</h2>
            <p className="periode">Novembre 2026 · Projet personnel</p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>L'idée</h3>
                        <p className="description-a-propos">
                            Afficher sur son profil Discord ce qu'on fait dans son navigateur : la vidéo YouTube en
                            cours, la musique sur Deezer, le dépôt GitHub ouvert... uniquement sur les sites choisis.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Deux programmes qui se parlent</h3>
                        <p className="description-a-propos">
                            Une extension Chrome (Manifest V3) lit la page et envoie l'activité à un plugin pour
                            Vencord, un client Discord modifié. Ils communiquent en local par WebSocket, avec un
                            serveur que le plugin embarque sans aucune dépendance.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Des règles, pas du code</h3>
                        <p className="description-a-propos">
                            Chaque site est décrit par une règle déclarative. On peut en créer de nouvelles depuis la
                            page d'options, avec un aperçu sur un onglet ouvert, puis les exporter en JSON. Côté vie privée, le nom
                            d'un dépôt GitHub n'est affiché que s'il est public.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Compétences développées</h3>
                        <p className="description-a-propos">
                            Compétences du BUT Informatique, parcours A, niveau 3 (3ᵉ année) :
                            C1 « Réaliser un développement d'application ».
                        </p>
                        <ul className="liste-projets">
                            <li><strong>C1, AC 1 : choisir et implémenter les architectures adaptées.</strong> L'extension et le plugin sont deux programmes indépendants reliés par WebSocket, et chaque site est décrit par une règle plutôt que par du code.</li>
                            <li><strong>C1, AC 3 : intégrer des solutions dans un environnement de production.</strong> Le projet s'intègre à deux logiciels existants, Chrome et Discord, avec une reconnexion automatique si l'un des deux s'arrête.</li>
                        </ul>
                    </div>

                    <ul className="liste-projets">
                        <li>9 sites préconfigurés, dont YouTube, Twitch, GitHub et Deezer</li>
                        <li>Reconnexion automatique et choix automatique de l'onglet à afficher</li>
                        <li>Tests unitaires et d'intégration avec Vitest</li>
                    </ul>
                    <a className="bouton-action" href="https://github.com/Bourinou/venchrome" target="_blank">Voir le code <FaExternalLinkAlt /></a>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">TypeScript</span>
                <span className="etiquette">Extension Chrome</span>
                <span className="etiquette">WebSocket</span>
                <span className="etiquette">Vite</span>
            </div>
        </section>
    );
}
