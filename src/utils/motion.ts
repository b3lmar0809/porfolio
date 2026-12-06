/**
 *motion class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/

//para limitar un numero entre el min y max (0 1)
export const clamp = (value: number, min =0, max = 1): number =>
    Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, t: number): number => from + (to - from) * t;

//para acelerar y frenar suavemente en la animacion
export const easeInOutCubic = (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

//para el tramo lento de la foto
export const easeInOutSine = (t: number): number => -(Math.cos(Math.PI * t) - 1) / 2;

export const prefersReducedMotion = (): boolean =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;