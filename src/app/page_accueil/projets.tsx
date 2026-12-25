'use client';
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function Projets() {
    return (
        <section className="projets" id="projets">
            <div className="conteneur">
                <h2 className="titre-section">Mes Projets</h2>
                <div className="grille-projets">

                    <Link href="projets/mikutv">
                        <div className="carte" id="projet-mikutv">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Miku TV</h3>
                            <p className="periode">Depuis décembre 2026 <span className="badge-en-cours">En cours</span></p>
                            <p className="description">Débloater ma télé Hisense : fini les bloatwares, les pubs et les
                                services IA inutiles, place à mes propres programmes.</p>
                            <div className="etiquettes">
                                <span className="etiquette">C / C++</span>
                                <span className="etiquette">Linux embarqué</span>
                                <span className="etiquette">ARM</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/bourinoudownload">
                        <div className="carte" id="projet-bourinoudownload">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>BourinouDownload</h3>
                            <p className="periode">Décembre 2026</p>
                            <p className="description">Partage de fichiers et de dossiers depuis son PC, avec zip à la
                                volée et reprise des téléchargements.</p>
                            <div className="etiquettes">
                                <span className="etiquette">Node.js</span>
                                <span className="etiquette">JavaScript</span>
                                <span className="etiquette">HTTP</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/ndi2026">
                        <div className="carte" id="projet-ndi2026">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Nuit de l'Info 2026</h3>
                            <p className="periode">3-4 Décembre 2026</p>
                            <p className="description">Hackathon national d'une nuit : Namib 121, le cockpit de poche d'un
                                explorateur dans le désert.</p>
                            <div className="etiquettes">
                                <span className="etiquette">TypeScript</span>
                                <span className="etiquette">Three.js</span>
                                <span className="etiquette">Hackathon</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/skills">
                        <div className="carte" id="projet-skills">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Skills pour agents IA</h3>
                            <p className="periode">Novembre - Décembre 2026</p>
                            <p className="description">Deux ensembles de skills pour organiser de gros projets et créer des
                                vidéos 3D.</p>
                            <div className="etiquettes">
                                <span className="etiquette">Agents IA</span>
                                <span className="etiquette">Python</span>
                                <span className="etiquette">Blender</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/venchrome">
                        <div className="carte" id="projet-venchrome">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Venchrome</h3>
                            <p className="periode">Novembre 2026</p>
                            <p className="description">Extension Chrome qui affiche sur Discord ce qu'on fait sur les sites
                                de son choix.</p>
                            <div className="etiquettes">
                                <span className="etiquette">TypeScript</span>
                                <span className="etiquette">Extension Chrome</span>
                                <span className="etiquette">WebSocket</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/dearfawn">
                        <div className="carte" id="projet-dearfawn">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Dear Fawn</h3>
                            <p className="periode">Depuis novembre 2026 <span className="badge-en-cours">En cours</span></p>
                            <p className="description">Jeu narratif 3D à la première personne : un huis clos dans un gîte
                                perdu sous la neige.</p>
                            <div className="etiquettes">
                                <span className="etiquette">Unity</span>
                                <span className="etiquette">C#</span>
                                <span className="etiquette">Blender</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/exige">
                        <div className="carte" id="projet-exige">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Exige</h3>
                            <p className="periode">Depuis novembre 2026 <span className="badge-en-cours">En cours</span></p>
                            <p className="description">Jeu de gestion d'entreprise né en GW-BASIC : à
                                quatre, nous reprenons son API Symfony.</p>
                            <div className="etiquettes">
                                <span className="etiquette">PHP</span>
                                <span className="etiquette">Symfony</span>
                                <span className="etiquette">MySQL</span>
                                <span className="etiquette">Docker</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/pawtyparty">
                        <div className="carte" id="projet-pawtyparty">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Pawty Party</h3>
                            <p className="periode">Depuis octobre 2026 <span className="badge-en-cours">En cours</span></p>
                            <p className="description">Party game 3D multijoueur dans le navigateur : 3 plateaux et
                                22 mini-jeux, de 2 à 6 joueurs.</p>
                            <div className="etiquettes">
                                <span className="etiquette">JavaScript</span>
                                <span className="etiquette">Node.js</span>
                                <span className="etiquette">Three.js</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/demos">
                        <div className="carte" id="projet-demos">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Site de Vote (Demos)</h3>
                            <p className="periode">2024-2025</p>
                            <p className="description">Application web de vote en ligne avec gestion d'utilisateurs et questions
                                (MVC, PHP).</p>
                            <div className="etiquettes">
                                <span className="etiquette">PHP</span>
                                <span className="etiquette">MVC</span>
                                <span className="etiquette">MySQL</span>
                                <span className="etiquette">Web</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/ndi2024">
                        <div className="carte" id="projet-ndi2024">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Nuit de l'Info 2024</h3>
                            <p className="periode">5-6 Décembre 2024</p>
                            <p className="description">Hackathon national de 12h : création d’une plateforme web collaborative en
                                équipe.</p>
                            <div className="etiquettes">
                                <span className="etiquette">Hackathon</span>
                                <span className="etiquette">Team work</span>
                                <span className="etiquette">Web</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/pokemongame">
                        <div className="carte" id="projet-pokemon">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Jeu de Cartes Pokémon</h3>
                            <p className="periode">2024</p>
                            <p className="description">Jeu de cartes Pokémon développé en Java et JavaFX:
                                logique , gestion d’événements, etc.</p>
                            <div className="etiquettes">
                                <span className="etiquette">Java</span>
                                <span className="etiquette">JavaFX</span>
                                <span className="etiquette">POO</span>
                            </div>
                        </div>
                    </Link>

                    <Link href="projets/escapegame">
                        <div className="carte" id="projet-escapegame">
                            <div className="indicateur-carte">
                                <FaExternalLinkAlt />
                            </div>
                            <h3>Site Web Escape Game</h3>
                            <p className="periode">2024</p>
                            <p className="description">Site statique immersif pour un Escape Game, design responsive et énigmes
                                interactives.</p>
                            <div className="etiquettes">
                                <span className="etiquette">HTML5</span>
                                <span className="etiquette">CSS3</span>
                                <span className="etiquette">Responsive Design</span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}