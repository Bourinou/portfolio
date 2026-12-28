import { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
    title: "BourinouDownload",
    description: "BourinouDownload : partage de fichiers et de dossiers directement depuis son PC.",
};

export default function BourinouDownload() {
    return (
        <section className="projet">
            <h2 className="titre-section">BourinouDownload</h2>
            <p className="periode">Décembre 2026 · Projet personnel</p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>L'idée</h3>
                        <p className="description-a-propos">
                            Envoyer de gros fichiers à des amis sans passer par un service en ligne. Mon PC les
                            sert directement : on ouvre un lien, on parcourt les dossiers et on télécharge, sans compte.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Des zips à la volée</h3>
                        <p className="description-a-propos">
                            Un dossier entier se télécharge en .zip, créé pendant l'envoi sans fichier temporaire. Sa
                            taille exacte est connue dès le départ et un téléchargement coupé peut reprendre là où il
                            s'était arrêté, ce qui a demandé de gérer le format ZIP octet par octet.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>L'administration</h3>
                        <p className="description-a-propos">
                            Une page accessible seulement depuis le PC permet d'ajouter des fichiers, de limiter le débit
                            et le nombre d'envois, et de suivre les téléchargements en direct. Caddy s'occupe du HTTPS.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Compétences développées</h3>
                        <p className="description-a-propos">
                            Compétences du BUT Informatique, parcours A, niveau 3 (3ᵉ année) :
                            C1 « Réaliser un développement d'application » et C2 « Optimiser
                            des applications ».
                        </p>
                        <ul className="liste-projets">
                            <li><strong>C1, AC 1 : choisir et implémenter les architectures adaptées.</strong> La page publique et la page d'administration sont séparées, et chaque partie (zip, transferts, réglages) a son propre fichier.</li>
                            <li><strong>C1, AC 3 : intégrer des solutions dans un environnement de production.</strong> L'application est en service sur mon PC, derrière Caddy pour le HTTPS.</li>
                            <li><strong>C2, AC 1 : anticiper les résultats de diverses métriques.</strong> La taille exacte d'un zip est calculée avant l'envoi, et rien n'est écrit sur le disque, même pour un gros dossier.</li>
                        </ul>
                    </div>

                    <ul className="liste-projets">
                        <li>Node.js natif, sans framework ni dépendance npm</li>
                        <li>Débit partagé entre les téléchargements, réglable en cours d'envoi</li>
                        <li>Protections contre le CSRF, le DNS rebinding et la sortie de dossier</li>
                    </ul>
                    <a className="bouton-action" href="https://github.com/Bourinou/BourinouDownload" target="_blank">Voir le code <FaExternalLinkAlt /></a>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">Node.js</span>
                <span className="etiquette">JavaScript</span>
                <span className="etiquette">HTTP</span>
                <span className="etiquette">Caddy</span>
            </div>
        </section>
    );
}
