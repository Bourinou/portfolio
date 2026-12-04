import Image from 'next/image';

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jeu de Cartes Pokémon",
  description: "Jeu de Cartes Pokémon : Application de jeu interactive basée sur les règles Pokémon un peu modifiées.",
};


export default function PokemonGame() {
  return (
    <section className="projet">
      <h2 className="titre-section">Jeu de Cartes Pokémon</h2>
      <p className="periode">2024</p>
      <div className="contenu-a-propos">
        <div className="details-projet">
          <div className="carte">
            <h3>Un duel stratégique</h3>
            <p className="description-a-propos">
                Une version numérique du jeu de cartes Pokémon : deux joueurs s'affrontent en gérant leurs cartes et leurs énergies. L'interface est réalisée en JavaFX.
            </p>
          </div>

          <div className="carte">
            <h3>Moteur de jeu & JavaFX</h3>
            <p className="description-a-propos">
                À partir d'une base fournie, j'ai implémenté le moteur de jeu avec des règles simplifiées : tours, dégâts selon les types (Eau, Feu, Plante, etc.) et conditions de victoire. L'interface affiche le plateau, les mains, la zone de combat et les énergies, et bloque les actions illégales pendant le tour adverse.
            </p>
          </div>

          <div className="carte">
            <h3>Architecture & Programmation Objet</h3>
            <p className="description-a-propos">
                Tout est développé en Java. Les types de cartes (Pokémon, Énergie, Dresseur) reposent sur l'héritage et le polymorphisme : un bon exercice de programmation orientée objet.
            </p>
          </div>

          <ul className="liste-projets">
            <li>Moteur de jeu inspiré des règles Pokémon</li>
            <li>Gestion des cartes, points de vie, effets et attaques</li>
            <li>Interface graphique moderne et interactive</li>
          </ul>
        </div>

        <div className="galerie-projet">
          <div className="item-galerie">
            <Image
              alt="Interface de connexion du jeu Pokémon"
              loading="lazy"
              src="/images/pokemon_accueil.jpg"
              width={600}
              height={400}
            />
            <div className="legende-galerie">Écran d'accueil et connexion</div>
          </div>
          <div className="item-galerie">
            <Image
              alt="Plateau de jeu Pokémon en combat"
              loading="lazy"
              src="/images/pokemon_plateau.png"
              width={600}
              height={400}
            />
            <div className="legende-galerie">Plateau de jeu interactif</div>
          </div>
        </div>
      </div>
      <div className="etiquettes">
        <span className="etiquette">Java</span>
        <span className="etiquette">JavaFX</span>
        <span className="etiquette">Jeu</span>
      </div>
    </section>
  );
}