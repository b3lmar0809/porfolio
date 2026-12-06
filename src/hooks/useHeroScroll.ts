/**
 *useHeroScroll class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useEffect, useState, type RefObject } from 'react';
import { clamp } from '../utils/motion';

export interface HeroScroll {
    //Avance de la escena 0 al inicio, 1 cuando termina la parte fija
    progress: number;
    exit: number;
    width: number;
    height: number;
    navBottom: number;
}

const INITIAL: HeroScroll = { progress: 0, exit: 0, width: 1440, height: 900, navBottom: 70 };

/**
 * Mide el avance del scroll dentro del inicio.
 * trackRef: la sección alta que se recorre; stageRef: la escena fija (sticky).
 */
export function useHeroScroll(
    trackRef: RefObject<HTMLElement | null>,
    stageRef: RefObject<HTMLElement | null>,
): HeroScroll {
    const [state, setState] = useState<HeroScroll>(INITIAL);

    useEffect(() => {
        let frame = 0;
        let active = true;
        let navBottom = INITIAL.navBottom;

        // El navbar solo se mide si el menú del teléfono no está abierto
        const readNav = () => {
            const nav = document.getElementById('nav');
            if (nav && document.documentElement.style.overflow !== 'hidden') {
                navBottom = Math.round(nav.getBoundingClientRect().bottom);
            }
        };

        const measure = () => {
            frame = 0;
            const track = trackRef.current;
            const stage = stageRef.current;
            if (!track || !stage) return;

            const width = stage.clientWidth;
            const height = stage.clientHeight;
            const total = Math.max(1, track.offsetHeight - height);
            const top = track.getBoundingClientRect().top;
            const progress = clamp(-top / total);
            const exit = Math.round(Math.min(height, Math.max(0, -top - total)));

            // Solo actualizamos si algo cambió de verdad (evita renders de más)
            setState((prev) =>
                prev.width === width &&
                prev.height === height &&
                prev.exit === exit &&
                prev.navBottom === navBottom &&
                Math.abs(prev.progress - progress) < 0.001
                    ? prev
                    : { progress, exit, width, height, navBottom },
            );
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };
        const onResize = () => {
            readNav();
            schedule();
        };

        readNav();
        measure();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', onResize);
        // Cuando carga la tipografía, el navbar puede cambiar de alto
        document.fonts.ready.then(() => {
            if (active) onResize();
        });

        return () => {
            active = false;
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', onResize);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [trackRef, stageRef]);

    return state;
}