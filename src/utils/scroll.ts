/**
 *scroll class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import {easeInOutCubic, easeInOutSine, prefersReducedMotion} from "./motion.ts";

interface Segment {
    from: number;
    to: number;
    duration: number;
    ease: (t: number) => number;
}

let frameId = 0;
let removeListeners: (() => void) | null = null;

// Detiene el scroll automaticamente
function stopScroll() {
    if (!frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    removeListeners?.();
    removeListeners = null;
}

//divide el recorrido para que el tramo de la foto se notee la animacion
function buildSegments(start: number, target: number): Segment[] {
    const distance = target - start;
    const track = document.getElementById('inicio');
    const stage = document.getElementById('inicio-escena');
    const heroEnd = track && stage ? track.offsetTop + track.offsetHeight - stage.clientHeight : -1;

    if (distance > 0 && heroEnd > start + 40 && target > heroEnd) {
        const heroDistance = heroEnd - start;
        const restDistance = target - heroEnd;
        return [
            { from: start, to: heroEnd, duration: Math.min(3200, Math.max(1800, heroDistance * 1.6)), ease: easeInOutSine },
            { from: heroEnd, to: target, duration: Math.min(1600, Math.max(700, restDistance * 0.6)), ease: easeInOutCubic },
        ];
    }

    return [
        { from: start, to: target, duration: Math.min(2600, Math.max(1100, Math.abs(distance) * 0.75)), ease: easeInOutCubic },
    ];
}

//Desplaza la pagina hasta `target` (en px) con una animacion suav
export function smoothScrollTo(target: number): void {
    stopScroll();
    const start = window.scrollY;
    if (Math.abs(target - start) < 2) return;

    if (prefersReducedMotion()) {
        window.scrollTo(0, target);
        return;
    }

    const segments = buildSegments(start, target);
    let index = 0;
    let segmentStart = performance.now();

    // Si la persona mueve la rueda o toca la pantalla, le devolvemos el control del scroll
    const interrupt = () => stopScroll();
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchstart', interrupt, { passive: true });
    removeListeners = () => {
        window.removeEventListener('wheel', interrupt);
        window.removeEventListener('touchstart', interrupt);
    };

    const step = (now: number) => {
        const segment = segments[index];
        const t = Math.min(1, (now - segmentStart) / segment.duration);
        window.scrollTo(0, segment.from + (segment.to - segment.from) * segment.ease(t));

        if (t < 1) {
            frameId = requestAnimationFrame(step);
            return;
        }
        index += 1;
        if (index < segments.length) {
            segmentStart = now;
            frameId = requestAnimationFrame(step);
        } else {
            stopScroll();
        }
    };

    frameId = requestAnimationFrame(step);
}

/**
 * Lleva a una sección y deja su contenido centrado bajo el navbar.
 * Si la sección es más alta que la pantalla, alinea su inicio bajo el navbar.
 */
export function scrollToSection(id: string, navBottom?: number): void {
    if (id === 'inicio') {
        smoothScrollTo(0);
        return;
    }

    const section = document.getElementById(id);
    if (!section) return;

    const box = (section.firstElementChild as HTMLElement | null) ?? section;
    const nav = document.getElementById('nav');
    const navOffset = navBottom ?? (nav ? nav.getBoundingClientRect().bottom : 0);

    const rect = box.getBoundingClientRect();
    const styles = window.getComputedStyle(box);
    const paddingTop = parseFloat(styles.paddingTop) || 0;
    const paddingBottom = parseFloat(styles.paddingBottom) || 0;

    const contentTop = rect.top + paddingTop;
    const contentHeight = rect.height - paddingTop - paddingBottom;
    const available = window.innerHeight - navOffset;
    const offset = contentHeight < available - 48 ? (available - contentHeight) / 2 : 24;

    smoothScrollTo(Math.max(0, window.scrollY + contentTop - navOffset - offset));
}