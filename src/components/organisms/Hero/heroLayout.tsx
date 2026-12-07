/**
 *heroLayout class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { clamp, easeInOutCubic, lerp } from '../../../utils/motion';

/** Posición y tamaño de la foto ANTES de hacer scroll. */
export interface HeroLayout {
    photoWidth: number;
    photoHeight: number;
    photoLeft: number;
    photoTop: number;
    fontSize: number;
}

/**
 * Calcula dónde va la foto al inicio, según el tamaño de la pantalla.
 * width/height: tamaño de la escena · navBottom: borde inferior del navbar.
 */
export function getHeroLayout(width: number, height: number, navBottom: number, narrow: boolean): HeroLayout {
    const available = height - navBottom; // alto libre bajo el navbar
    let photoHeight = available * 0.74;
    let photoWidth = Math.min(photoHeight * 0.8, width * 0.62);

    if (narrow) {
        // En teléfono la foto es más vertical y ocupa más ancho
        photoWidth = width * 0.72;
        photoHeight = Math.min(photoWidth * 1.3, available * 0.66);
        photoWidth = Math.min(photoWidth, photoHeight / 1.3);
    }

    const fontSize = narrow
        ? Math.round(Math.min(56, width * 0.12))
        : Math.round(Math.max(40, Math.min(112, width * 0.075)));

    return {
        photoWidth,
        photoHeight,
        photoLeft: (width - photoWidth) / 2,
        photoTop: navBottom + (available - photoHeight) / 2,
        fontSize,
    };
}

/** Avances (de 0 a 1) de cada parte de la animación según el progreso del scroll. */
export function getHeroPhases(progress: number) {
    return {
        /** La foto crece hasta llenar la pantalla. */
        grow: easeInOutCubic(clamp(progress / 0.8)),
        /** El nombre y apellido salen hacia los lados. */
        names: easeInOutCubic(clamp(progress / 0.4)),
        /** Aparece la línea de abajo. */
        caption: easeInOutCubic(clamp((progress - 0.62) / 0.2)),
        /** El "Desliza" desaparece apenas empiezas a bajar. */
        hint: 1 - clamp(progress / 0.12),
    };
}

export { lerp };