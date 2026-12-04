import { Metadata } from "next";
import Image from 'next/image';

export const metadata: Metadata = {
    title: "Demos",
    description: "Demos : Application de vote en ligne.",
};

export default function Demos() {
    return (
        <section className="projet">
            <h2 className="titre-section">Site de Vote en Ligne (Demos)</h2>
            <p className="periode">2024-2025 (Semestre 3)</p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Un système de vote complet</h3>
                        <p className="description-a-propos">
                            Projet de groupe du semestre 3 du BUT Informatique : Demos est une application web de vote en ligne. Les utilisateurs créent des questions, y répondent et consultent les résultats, après authentification.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Architecture MVC & PHP</h3>
                        <p className="description-a-propos">
                            L'application suit une architecture MVC en PHP sans framework : contrôleur frontal, routage maison, sessions et base de données MySQL.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Gestion des utilisateurs et des questions</h3>
                        <p className="description-a-propos">
                            Deux rôles (utilisateur, organisateur), inscription et connexion, questions avec dates de début et de fin, et un filtre pour retrouver un vote.
                        </p>
                    </div>

                    <ul className="liste-projets">
                        <li>Architecture MVC en PHP natif</li>
                        <li>Système d'authentification et de gestion de compte</li>
                        <li>Création, vote et consultation de résultats</li>
                        <li>Base de données MySQL</li>
                    </ul>
                </div>

                <div className="galerie-projet">
                    <div className="item-galerie">
                        <Image
                            alt="Page d'accueil de Demos (non connecté)"
                            loading="lazy"
                            src="/images/demos_welcome_page.png"
                            width={600}
                            height={400}
                            style={{ height: '220px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Accueil (visiteur)</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Tableau de bord de l'administrateur"
                            loading="lazy"
                            src="/images/demos_welcome_page_admin.png"
                            width={600}
                            height={400}
                            style={{ height: '220px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Accueil (administrateur)</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Consultation des questions de vote"
                            loading="lazy"
                            src="/images/demos_questions.png"
                            width={600}
                            height={400}
                            style={{ height: '220px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Liste des questions</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Formulaire de création de question"
                            loading="lazy"
                            src="/images/demos_creation_questions.png"
                            width={600}
                            height={400}
                            style={{ height: '220px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Création de question</div>
                    </div>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">PHP</span>
                <span className="etiquette">MVC</span>
                <span className="etiquette">MySQL</span>
                <span className="etiquette">HTML/CSS</span>
            </div>
        </section>
    );
}