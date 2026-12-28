import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

function Carte({ href, id, children }: { href: string; id: string; children: React.ReactNode }) {
    return (
        <Link href={href}>
            <div className="carte" id={id}>
                <div className="indicateur-carte">
                    <FaExternalLinkAlt />
                </div>
                {children}
            </div>
        </Link>
    );
}

export default function Projets() {
    return (
        <section id="projets">
            <div className="conteneur">
                <h2 className="titre-section">Mes Projets</h2>
                <div className="grille-projets">

                    <Carte href="projets/mikutv" id="projet-mikutv">
                        <h3>Miku TV</h3>
                        <p className="periode">Depuis décembre 2026 <span className="badge-en-cours">En cours</span><br />Projet personnel</p>
                        <p className="description">Débloater ma télé Hisense : fini les bloatwares, les pubs et les
                            services IA inutiles, place à mes propres programmes.</p>
                        <div className="etiquettes">
                            <span className="etiquette">C / C++</span>
                            <span className="etiquette">Linux embarqué</span>
                            <span className="etiquette">ARM</span>
                        </div>
                    </Carte>

                    <Carte href="projets/bourinoudownload" id="projet-bourinoudownload">
                        <h3>BourinouDownload</h3>
                        <p className="periode">Décembre 2026<br />Projet personnel</p>
                        <p className="description">Partage de fichiers et de dossiers depuis son PC, avec zip à la
                            volée et reprise des téléchargements.</p>
                        <div className="etiquettes">
                            <span className="etiquette">Node.js</span>
                            <span className="etiquette">JavaScript</span>
                            <span className="etiquette">HTTP</span>
                        </div>
                    </Carte>

                    <Carte href="projets/ndi2026" id="projet-ndi2026">
                        <h3>Nuit de l'Info 2026</h3>
                        <p className="periode">3-4 Décembre 2026<br />Projet d'études</p>
                        <p className="description">Hackathon national d'une nuit : Namib 121, le cockpit de poche d'un
                            explorateur dans le désert.</p>
                        <div className="etiquettes">
                            <span className="etiquette">TypeScript</span>
                            <span className="etiquette">Three.js</span>
                            <span className="etiquette">Hackathon</span>
                        </div>
                    </Carte>

                    <Carte href="projets/skills" id="projet-skills">
                        <h3>Skills pour agents IA</h3>
                        <p className="periode">Novembre - Décembre 2026<br />Projet personnel</p>
                        <p className="description">Deux ensembles de skills pour organiser de gros projets et créer des
                            vidéos 3D.</p>
                        <div className="etiquettes">
                            <span className="etiquette">Agents IA</span>
                            <span className="etiquette">Python</span>
                            <span className="etiquette">Blender</span>
                        </div>
                    </Carte>

                    <Carte href="projets/dearfawn" id="projet-dearfawn">
                        <h3>Dear Fawn ⭐</h3>
                        <p className="periode">Depuis novembre 2026 <span className="badge-en-cours">En cours</span><br />Projet personnel</p>
                        <p className="description">Jeu narratif 3D à la première personne : un huis clos dans un gîte
                            perdu sous la neige.</p>
                        <div className="etiquettes">
                            <span className="etiquette">Unity</span>
                            <span className="etiquette">C#</span>
                            <span className="etiquette">Blender</span>
                        </div>
                    </Carte>

                    <Carte href="projets/venchrome" id="projet-venchrome">
                        <h3>Venchrome</h3>
                        <p className="periode">Novembre 2026<br />Projet personnel</p>
                        <p className="description">Extension Chrome qui affiche sur Discord ce qu'on fait sur les sites
                            de son choix.</p>
                        <div className="etiquettes">
                            <span className="etiquette">TypeScript</span>
                            <span className="etiquette">Extension Chrome</span>
                            <span className="etiquette">WebSocket</span>
                        </div>
                    </Carte>

                    <Carte href="projets/exige" id="projet-exige">
                        <h3>Exige</h3>
                        <p className="periode">Depuis novembre 2026 <span className="badge-en-cours">En cours</span><br />SAÉ</p>
                        <p className="description">Jeu de gestion d'entreprise né en GW-BASIC : à
                            quatre, nous reprenons son API Symfony.</p>
                        <div className="etiquettes">
                            <span className="etiquette">PHP</span>
                            <span className="etiquette">Symfony</span>
                            <span className="etiquette">MySQL</span>
                            <span className="etiquette">Docker</span>
                        </div>
                    </Carte>

                    <Carte href="projets/pawtyparty" id="projet-pawtyparty">
                        <h3>Pawty Party</h3>
                        <p className="periode">Depuis octobre 2026 <span className="badge-en-cours">En cours</span><br />Projet personnel</p>
                        <p className="description">Party game 3D multijoueur dans le navigateur : 3 plateaux et
                            22 mini-jeux, de 2 à 6 joueurs.</p>
                        <div className="etiquettes">
                            <span className="etiquette">JavaScript</span>
                            <span className="etiquette">Node.js</span>
                            <span className="etiquette">Three.js</span>
                        </div>
                    </Carte>

                    <Carte href="projets/demos" id="projet-demos">
                        <h3>Site de Vote (Demos)</h3>
                        <p className="periode">2025-2026<br />Projet d'études</p>
                        <p className="description">Application web de vote en ligne avec gestion d'utilisateurs et questions
                            (MVC, PHP).</p>
                        <div className="etiquettes">
                            <span className="etiquette">PHP</span>
                            <span className="etiquette">MVC</span>
                            <span className="etiquette">MySQL</span>
                            <span className="etiquette">Web</span>
                        </div>
                    </Carte>

                    <Carte href="projets/pokemongame" id="projet-pokemon">
                        <h3>Jeu de Cartes Pokémon</h3>
                        <p className="periode">2025<br />Projet d'études</p>
                        <p className="description">Jeu de cartes Pokémon développé en Java et JavaFX:
                            logique , gestion d’événements, etc.</p>
                        <div className="etiquettes">
                            <span className="etiquette">Java</span>
                            <span className="etiquette">JavaFX</span>
                            <span className="etiquette">POO</span>
                        </div>
                    </Carte>

                    <Carte href="projets/ndi2024" id="projet-ndi2024">
                        <h3>Nuit de l'Info 2024</h3>
                        <p className="periode">5-6 Décembre 2024<br />Projet d'études</p>
                        <p className="description">Hackathon national de 12h : création d’une plateforme web collaborative en
                            équipe.</p>
                        <div className="etiquettes">
                            <span className="etiquette">Hackathon</span>
                            <span className="etiquette">Team work</span>
                            <span className="etiquette">Web</span>
                        </div>
                    </Carte>

                    <Carte href="projets/escapegame" id="projet-escapegame">
                        <h3>Site Web Escape Game</h3>
                        <p className="periode">2024<br />Projet d'études</p>
                        <p className="description">Site statique immersif pour un Escape Game, design responsive et énigmes
                            interactives.</p>
                        <div className="etiquettes">
                            <span className="etiquette">HTML5</span>
                            <span className="etiquette">CSS3</span>
                            <span className="etiquette">Responsive Design</span>
                        </div>
                    </Carte>
                </div>
            </div>
        </section>
    );
}