'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageLoadEffects() {
    const pathname = usePathname();

    useEffect(() => {
        document.body.classList.add('charge');
        document.body.classList.add('apparition');

        const ageText = document.getElementById('age');
        if (ageText) {
            const birthDate = new Date('2006-03-19');
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            ageText.textContent = age.toString() + ' ans';
        }
    }, [pathname]);
    return null;
}
