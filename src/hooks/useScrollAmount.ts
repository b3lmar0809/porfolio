/**
 *useScrollAmount class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useEffect, useState } from 'react';
import { clamp } from '../utils/motion';

//Devuelve de 0 a 1 cuand se ha bajado en los primeros `distance` px (para el navbar)
export function useScrollAmount(distance = 160): number {
    const [amount, setAmount] = useState(0);

    useEffect(() => {
        let frame = 0;
        const read = () => {
            frame = 0;
            const next = Math.round(clamp(window.scrollY / distance) * 100) / 100;
            setAmount((prev) => (prev === next ? prev : next));
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(read);
        };

        read();
        window.addEventListener('scroll', schedule, { passive: true });
        return () => {
            window.removeEventListener('scroll', schedule);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [distance]);

    return amount;
}