import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Exige",
    description: "Exige : un jeu de gestion d'entreprise né en GW-BASIC, repris sous forme d'API Symfony.",
};

export default function Exige() {
    return (
        <section className="projet">
            <h2 className="titre-section">Exige</h2>
            <p className="periode">Depuis novembre 2026 (Semestre 5) <span className="badge-en-cours">En cours</span></p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Le projet</h3>
                        <p className="description-a-propos">
                            Exige est un jeu pédagogique de gestion d'entreprise, écrit à l'origine en GW-BASIC. Un
                            autre étudiant avait commencé à le réécrire en API Symfony pendant son stage. À quatre, nous
                            la corrigeons, la complétons et la testons, avant de créer une interface en Vue, encore à
                            venir.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Une partie</h3>
                        <p className="description-a-propos">
                            Chaque équipe dirige une entreprise et décide des prix, de la production, des salaires, de
                            la publicité ou des emprunts. L'arbitre lance la période, le marché réagit, et chacun
                            découvre son bilan, son résultat et son cours de bourse.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Rester fidèle à l'original</h3>
                        <p className="description-a-propos">
                            Pour vérifier la simulation, les tests rejouent une partie de six équipes et comparent les
                            résultats ligne par ligne à ceux du jeu d'origine, sur les quatre premières périodes. Il a
                            même fallu reproduire les arrondis de GW-BASIC ; quelques écarts restent à corriger.
                        </p>
                    </div>

                    <ul className="liste-projets">
                        <li>API REST avec Symfony 7.4, API Platform et Doctrine</li>
                        <li>Connexion par JWT et droits vérifiés pour chaque rôle</li>
                        <li>Plus de 700 tests automatisés avec PHPUnit</li>
                        <li>Installation avec Docker Compose</li>
                    </ul>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">PHP</span>
                <span className="etiquette">Symfony</span>
                <span className="etiquette">MySQL</span>
                <span className="etiquette">Docker</span>
            </div>
        </section>
    );
}
