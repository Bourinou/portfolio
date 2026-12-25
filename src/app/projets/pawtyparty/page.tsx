import { Metadata } from "next";
import Image from 'next/image';

export const metadata: Metadata = {
    title: "Pawty Party",
    description: "Pawty Party : party game 3D multijoueur jouable dans le navigateur.",
};

export default function PawtyParty() {
    return (
        <section className="projet">
            <h2 className="titre-section">Pawty Party</h2>
            <p className="periode">Depuis octobre 2026 <span className="badge-en-cours">En cours</span></p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Le jeu</h3>
                        <p className="description-a-propos">
                            Un party game 3D pour jouer entre amis, de 2 à 6 joueurs, sans rien installer : on ouvre
                            la page et on rejoint le salon. Chacun lance les dés, avance sur le plateau, achète des
                            objets et des étoiles, puis tout le monde s'affronte dans un mini-jeu à chaque tour.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Le multijoueur</h3>
                        <p className="description-a-propos">
                            Le serveur Node.js fait autorité et calcule les mini-jeux d'action à 30 images par seconde.
                            Côté navigateur, les déplacements sont prédits puis corrigés, et un tampon qui s'adapte à
                            la connexion garde les autres joueurs fluides. Après une coupure, on reprend sa place.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Les performances</h3>
                        <p className="description-a-propos">
                            Les décors en Three.js sont fusionnés et instanciés pour limiter les appels de rendu, et la
                            qualité s'ajuste à la machine. Un banc de mesure rejoue des parties et simule 6 profils
                            réseau pour repérer les régressions.
                        </p>
                    </div>

                    <ul className="liste-projets">
                        <li>3 plateaux, 22 mini-jeux et 12 personnages</li>
                        <li>Clavier, manette et tactile, en français et en anglais</li>
                        <li>JavaScript sans framework, WebSocket et Three.js</li>
                    </ul>
                </div>

                <div className="galerie-projet">
                    <div className="item-galerie">
                        <Image
                            alt="Menu de Pawty Party avec la sélection des personnages"
                            loading="lazy"
                            src="/images/pawtyparty_menu.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Choix du personnage</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Plateau Île Kawaii pendant une partie"
                            loading="lazy"
                            src="/images/pawtyparty_ile_kawaii.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Île Kawaii</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Plateau Royaume des Nuages pendant une partie"
                            loading="lazy"
                            src="/images/pawtyparty_nuages.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Royaume des Nuages</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Plateau Métropaw pendant une partie"
                            loading="lazy"
                            src="/images/pawtyparty_metropaw.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Métropaw</div>
                    </div>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">JavaScript</span>
                <span className="etiquette">Node.js</span>
                <span className="etiquette">Three.js</span>
                <span className="etiquette">WebSocket</span>
            </div>
        </section>
    );
}
