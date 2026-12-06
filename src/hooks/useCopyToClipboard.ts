/**
 *useCopyToClipboard class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useCallback, useEffect, useRef, useState } from 'react';

/** Copia texto al portapapeles y avisa con `copied` durante unos segundos. */
export function useCopyToClipboard(resetAfter = 2200) {
    const [copied, setCopied] = useState(false);
    const timer = useRef(0);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copy = useCallback(
        async (text: string) => {
            try {
                await navigator.clipboard.writeText(text);
            } catch {
                // Respaldo para navegadores o contextos sin acceso al portapapeles
                const area = document.createElement('textarea');
                area.value = text;
                area.setAttribute('readonly', '');
                area.style.position = 'fixed';
                area.style.opacity = '0';
                document.body.appendChild(area);
                area.select();
                document.execCommand('copy');
                document.body.removeChild(area);
            }
            setCopied(true);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setCopied(false), resetAfter);
        },
        [resetAfter],
    );

    return { copied, copy };
} 