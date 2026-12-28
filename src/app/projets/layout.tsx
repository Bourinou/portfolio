'use client';
import { useEffect, useState } from "react";
import "./projets.css";

export default function ProjetsLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [activeImg, setActiveImg] = useState<{ src: string; alt: string } | null>(null);

    useEffect(() => {
        const fermer = (e: KeyboardEvent) => e.key === 'Escape' && setActiveImg(null);
        window.addEventListener('keydown', fermer);
        return () => window.removeEventListener('keydown', fermer);
    }, []);

    const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'IMG' && target.closest('.item-galerie')) {
            const img = target as HTMLImageElement;
            setActiveImg({
                // data-grande : version pleine taille, quand la galerie affiche une miniature
                src: img.dataset.grande || img.src,
                alt: img.alt
            });
        }
    };

    return (
        <div onClick={handleImageClick}>
            {children}
            {activeImg && (
                <div 
                    className="lightbox-overlay" 
                    onClick={() => setActiveImg(null)}
                >
                    <div className="lightbox-content">
                        <img src={activeImg.src} alt={activeImg.alt} className="lightbox-img" />
                        {activeImg.alt && <p className="lightbox-caption">{activeImg.alt}</p>}
                        <button className="lightbox-close">&times;</button>
                    </div>
                </div>
            )}
        </div>
    );
}

