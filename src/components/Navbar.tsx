'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const pathname = usePathname();

  const suivreLien = (e: MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    // Next.js ne défile pas quand l'adresse contient déjà cette ancre
    const { href, hash } = e.currentTarget;
    if (href === window.location.href) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  };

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
          <Link href="/#accueil" onClick={suivreLien}>
            <span className="logo-nav">Bourinou</span>
          </Link>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><Link href="/#accueil" className="lien-nav" onClick={suivreLien}>Accueil</Link></li>
            <li><Link href="/#a-propos" className="lien-nav" onClick={suivreLien}>À propos</Link></li>
            <li><Link href="/#compétences" className="lien-nav" onClick={suivreLien}>Compétences</Link></li>
            <li><Link href="/#formation" className="lien-nav" onClick={suivreLien}>Formation</Link></li>
            <li><Link href="/#experience" className="lien-nav" onClick={suivreLien}>Expérience</Link></li>
            <li><Link href="/#projets" className="lien-nav" onClick={suivreLien}>Projets</Link></li>
            <li><Link href="/#passions" className="lien-nav" onClick={suivreLien}>Passions</Link></li>
            <li><Link href="/#contacts" className="lien-nav" onClick={suivreLien}>Contact</Link></li>
          </ul>

          <div
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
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
