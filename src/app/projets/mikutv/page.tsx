import { Metadata } from "next";
import Image from 'next/image';

export const metadata: Metadata = {
    title: "Miku TV",
    description: "Miku TV : débloater une télé Hisense et remplacer les programmes du fabricant.",
};

export default function MikuTv() {
    return (
        <section className="projet">
            <h2 className="titre-section">Miku TV</h2>
            <p className="periode">Depuis décembre 2026 · Projet personnel <span className="badge-en-cours">En cours</span></p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Débloater ma télé</h3>
                        <p className="description-a-propos">
                            Ma télé Hisense était pleine de bloatwares, de pubs et de services IA totalement inutiles,
                            qui la faisaient ramer. Le but est de faire tourner le moins possible de programmes du
                            fabricant, pour avoir une télé légère qui affiche vite l'image de mon PC.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Remplacer l'essentiel</h3>
                        <p className="description-a-propos">
                            Pour se passer des programmes du fabricant, il a fallu refaire l'essentiel : image HDMI,
                            son, télécommande Bluetooth, Wi-Fi et menus, en C, C++ et scripts shell sur un Linux
                            embarqué ARM. L'accueil, aux couleurs de Hatsune Miku, s'appuie sur alvidaa, un projet
                            open source.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>YouTube sans pubs</h3>
                        <p className="description-a-propos">
                            YouTube s'ouvre depuis l'accueil, sans publicités : un petit script les retire des données
                            de la page avant que le lecteur ne les lise. Si YouTube change et que le filtre ne marche
                            plus, les vidéos continuent de se lancer normalement, avec les pubs.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Ne pas casser la télé</h3>
                        <p className="description-a-propos">
                            Le démarrage a trois niveaux : mon programme, une version de secours, puis celui du
                            fabricant. Avant d'aller sur la vraie télé, chaque version passe sur une fausse télé qui
                            simule pannes et coupures, et une seule commande suffit pour revenir en arrière.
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
                            <li><strong>C1, AC 3 : intégrer des solutions dans un environnement de production.</strong> Mes programmes tournent sur une vraie télé, avec une version de secours au démarrage et une commande pour revenir en arrière.</li>
                            <li><strong>C2, AC 2 : profiler, analyser et justifier le comportement d'un code existant.</strong> J'ai comparé le démarrage avec celui du fabricant sur cinq redémarrages : l'image arrive 4,6 s plus tôt.</li>
                        </ul>
                    </div>

                    <ul className="liste-projets">
                        <li>Bloatwares, pubs et services IA du fabricant désactivés</li>
                        <li>Image du PC affichée 11,5 s après le démarrage de Linux, contre 16,1 s avec le programme du fabricant</li>
                        <li>Écran d'accueil et barre de volume qui réagit au son</li>
                        <li>Compilation croisée pour ARM et tests automatisés</li>
                    </ul>
                </div>

                <div className="galerie-projet">
                    <div className="item-galerie">
                        <Image
                            alt="Écran d'accueil de Miku TV : horloge, entrées HDMI, YouTube, réglages et barre de volume"
                            src="/images/mikutv_accueil.webp"
                            width={1920}
                            height={1080}
                            style={{ height: 'auto', width: '100%' }}
                        />
                        <div className="legende-galerie">Aperçu de l'accueil et de la barre de volume</div>
                    </div>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">C / C++</span>
                <span className="etiquette">Linux embarqué</span>
                <span className="etiquette">ARM</span>
                <span className="etiquette">Python</span>
            </div>
        </section>
    );
}
