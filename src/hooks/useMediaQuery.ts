/**
 *useMediaQuery class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useEffect, useState } from 'react';

/** Devuelve true mientras se cumpla la media query, p. ej. '(max-width: 719px)'. */
export function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const media = window.matchMedia(query);
        const update = () => setMatches(media.matches);
        update();
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, [query]);

    return matches;
}

/** Atajo para saber si estamos en una pantalla de teléfono. */
export const useIsNarrow = (): boolean => useMediaQuery('(max-width: 719px)');