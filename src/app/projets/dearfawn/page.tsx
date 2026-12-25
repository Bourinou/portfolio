import { Metadata } from "next";
import Image from 'next/image';

export const metadata: Metadata = {
    title: "Dear Fawn",
    description: "Dear Fawn : jeu narratif 3D à la première personne, en développement sous Unity.",
};

export default function DearFawn() {
    return (
        <section className="projet">
            <h2 className="titre-section">Dear Fawn</h2>
            <p className="periode">Depuis novembre 2026 <span className="badge-en-cours">En cours</span></p>
            <div className="contenu-a-propos">
                <div className="details-projet">
                    <div className="carte">
                        <h3>Le jeu</h3>
                        <p className="description-a-propos">
                            Un jeu narratif en 3D à la première personne : un huis clos chaleureux dans un gîte perdu
                            sous la neige, dont le ton bascule peu à peu. Le décor principal est construit et les systèmes
                            de jeu sont programmés, certains encore dans une scène de test ; les scènes et les dialogues
                            définitifs restent à faire.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Un rendu de dessin animé</h3>
                        <p className="description-a-propos">
                            Le jeu a son propre rendu « toon », écrit en HLSL : ombres en aplats et contours dessinés.
                            Autour du gîte, une forêt d'environ 10 000 arbres est découpée en blocs : seuls ceux qui sont
                            proches et dans le champ de la caméra sont dessinés.
                        </p>
                    </div>

                    <div className="carte">
                        <h3>Rester discret</h3>
                        <p className="description-a-propos">
                            Dans certaines scènes, un personnage peut voir et entendre le joueur, et ses soupçons montent
                            petit à petit. Les règles du jeu sont séparées des scènes Unity, ce qui permet de les tester
                            automatiquement.
                        </p>
                    </div>

                    <ul className="liste-projets">
                        <li>Plus de 1 000 tests automatisés</li>
                        <li>Décor assemblé et contrôlé par des scripts Python et C#</li>
                        <li>Prévu en français et en anglais, sur Windows</li>
                    </ul>
                </div>

                <div className="galerie-projet">
                    <div className="item-galerie">
                        <Image
                            alt="Entrée du gîte enneigé la nuit"
                            loading="lazy"
                            src="/images/dearfawn_nuit.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">Le gîte, la nuit</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Remise en bois au bord de la forêt enneigée"
                            loading="lazy"
                            src="/images/dearfawn_remise.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">La remise et la forêt</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Chambre en bois éclairée par des lampes"
                            loading="lazy"
                            src="/images/dearfawn_chambre.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">La chambre du joueur</div>
                    </div>
                    <div className="item-galerie">
                        <Image
                            alt="Cuisine du gîte"
                            loading="lazy"
                            src="/images/dearfawn_cuisine.webp"
                            width={1600}
                            height={900}
                            style={{ height: '210px', width: 'auto' }}
                        />
                        <div className="legende-galerie">La cuisine</div>
                    </div>
                </div>
            </div>
            <div className="etiquettes">
                <span className="etiquette">Unity</span>
                <span className="etiquette">C#</span>
                <span className="etiquette">HLSL</span>
                <span className="etiquette">Blender</span>
            </div>
        </section>
    );
}
