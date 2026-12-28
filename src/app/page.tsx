import APropos from "@/app/page_accueil/a-propos";
import Compétences from "@/app/page_accueil/compétences";
import Formation from "@/app/page_accueil/formation";
import Experience from "@/app/page_accueil/experience";
import Projets from "@/app/page_accueil/projets";
import Passions from "@/app/page_accueil/passions";
import Contacts from "@/app/page_accueil/contacts";
import "@/app/page_accueil/page_accueil.css";
import Image from "next/image";

// régénère la page chaque jour pour que l'âge reste juste
export const revalidate = 86400;

function age() {
  const naissance = new Date('2006-03-19');
  const aujourdhui = new Date();
  const m = aujourdhui.getMonth() - naissance.getMonth();
  const anniversairePasse = m > 0 || (m === 0 && aujourdhui.getDate() >= naissance.getDate());
  return aujourdhui.getFullYear() - naissance.getFullYear() - (anniversairePasse ? 0 : 1);
}

export default function Home() {
  return (
    <>
      <section className="banniere" id="accueil">
        <div className="conteneur-banniere">
          <p className="bienvenue-banniere">Bienvenue sur mon portfolio</p>
          <div className="cadre-banniere">
            <div className="miku-hello" aria-hidden="true">
              <span className="bulle-hello">Hello!</span>
              <Image src="/miku/miku-hello.webp" alt="" width={322} height={196} loading="eager" className="gif-banniere" />
            </div>
            <span className="badge-01" aria-hidden="true">01</span>
            <h1 className="nom-banniere">Dimitri PAPE</h1>
            <div className="details-banniere">
              <p className="age-banniere">{age()} ans</p>
              <p className="titre-banniere">Étudiant en BUT Informatique</p>
              <p className="sous-titre-banniere">Passionné de développement web et de technologies innovantes</p>
            </div>
            <div className="actions-banniere">
              <a className="bouton-action" href="#a-propos">Découvrir mon profil</a>
              <a className="bouton-secondaire" href="#contacts">Me contacter</a>
            </div>
          </div>
        </div>
      </section>
      <APropos />
      <Compétences />
      <Formation />
      <Experience />
      <Projets />
      <Passions />
      <Contacts />
    </>
  );
}
