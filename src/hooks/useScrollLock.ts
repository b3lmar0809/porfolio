/**
 *useScrollLock class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useEffect } from 'react';

/** Bloquea el scroll de la página mientras `locked` sea true (menú, galería). */
export function useScrollLock(locked: boolean): void {
    useEffect(() => {
        if (!locked) return;
        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = 'hidden';
        return () => {
            root.style.overflow = previous;
        };
    }, [locked]);
}