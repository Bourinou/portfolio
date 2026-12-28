'use client';
import { useEffect } from 'react';

export default function PageLoadEffects() {
    useEffect(() => {
        document.body.classList.add('charge');
    }, []);
    return null;
}
