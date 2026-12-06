/**
 *useMagnetic class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useCallback, useRef, useState, type CSSProperties, type MouseEvent } from 'react';

/**
 * Efecto botón magnético.
 * - anchorRef: va en el elemento que se mueve (el botón).
 * - zoneProps: va en un contenedor un poco más grande (el "campo magnético").
 * - style / innerStyle: transform del botón y de su ícono.
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.4) {
    const anchorRef = useRef<T>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const onMouseMove = useCallback(
        (event: MouseEvent<HTMLElement>) => {
            const anchor = anchorRef.current;
            if (!anchor) return;
            const rect = anchor.getBoundingClientRect();
            setOffset({
                x: (event.clientX - (rect.left + rect.width / 2)) * strength,
                y: (event.clientY - (rect.top + rect.height / 2)) * strength,
            });
        },
        [strength],
    );

    const onMouseLeave = useCallback(() => setOffset({ x: 0, y: 0 }), []);

    const style: CSSProperties = { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` };
    const innerStyle: CSSProperties = {
        transform: `translate3d(${offset.x * 0.45}px, ${offset.y * 0.45}px, 0)`,
    };

    return { anchorRef, zoneProps: { onMouseMove, onMouseLeave }, style, innerStyle };
}