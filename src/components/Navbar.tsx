'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const pathname = usePathname();

  // marque le lien de la section affichée
  useEffect(() => {
    const majLienActif = () => {
      let actif = '';
      if (pathname.startsWith('/projets')) actif = 'projets';
      else if (pathname.startsWith('/experiences')) actif = 'experience';
      else document.querySelectorAll('section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) actif = section.id;
      });
      document.querySelectorAll('.lien-nav').forEach((lien) => {
        const cible = decodeURIComponent(lien.getAttribute('href') ?? '');
        lien.classList.toggle('actif', actif !== '' && cible === `/#${actif}`);
      });
    };
    majLienActif();
    window.addEventListener('scroll', majLienActif, { passive: true });
    return () => window.removeEventListener('scroll', majLienActif);
  }, [pathname]);

  return (
    <>
      <nav className="barre-navigation">
        <div className="conteneur-nav">
          <Link href="/#accueil" onClick={() => setIsMenuOpen(false)}>
            <span className="logo-nav">Bourinou</span>
          </Link>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><Link href="/#accueil" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Accueil</Link></li>
            <li><Link href="/#a-propos" className="lien-nav" onClick={() => setIsMenuOpen(false)}>À propos</Link></li>
            <li><Link href="/#compétences" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Compétences</Link></li>
            <li><Link href="/#formation" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Formation</Link></li>
            <li><Link href="/#experience" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Expérience</Link></li>
            <li><Link href="/#projets" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Projets</Link></li>
            <li><Link href="/#passions" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Passions</Link></li>
            <li><Link href="/#contacts" className="lien-nav" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
            {/* <li><Link href="/portfolio-apprentissage" className="lien-nav lien-nav-portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio d'apprentissage</Link></li> */}
          </ul>

          <div
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            id="hamburger"
            onClick={toggleMenu}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>
    </>
  );
}
