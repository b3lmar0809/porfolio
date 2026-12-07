/**
 *Gallery class
 *
 * @version 1.0.0 - 07 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 07 dic. 2026
 *
 **/
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from '../../../data/projects';
import { useScrollLock } from '../../../hooks/useScrollLock';
import { IconButton } from '../../atoms/IconButton/IconButton';
import styles from './Gallery.module.css';

interface GalleryProps {
    project: Project;
    onClose: () => void;
}

export function Gallery({ project, onClose }: GalleryProps) {
    const [index, setIndex] = useState(0);
    const panelRef = useRef<HTMLDivElement>(null);
    const titleId = useId();
    const total = project.shots.length;
    const shot = project.shots[index];

    // Mientras la galería este abierta, la pagina de atras no hace scroll
    useScrollLock(true);

    /** Avanza o retrocede al pasar la ultima vuelve a la primera (y al reves). */
    const step = useCallback(
        (delta: number) => setIndex((current) => (current + delta + total) % total),
        [total],
    );

    // Teclado: Escape cierra, flechas cambian de imagen
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            else if (event.key === 'ArrowLeft') step(-1);
            else if (event.key === 'ArrowRight') step(1);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose, step]);

    /*
     *  Te pongo mi cubana cada ve' que vo'a chingarte (Uh)
     *  Mami, yo le ronco porque no pueden matarme
     *  La única que puede ere' tú cuando apagamo' la luz
     *  Si quiere' vamo' pa' lo oscuro, Lady Gaga y lavada azul
     *
     *  Aunque yo sé que
     *  No soy el único que te lo mete
     *  No estamo' en sentimiento
    */
    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null;
        panelRef.current?.focus();
        return () => previous?.focus({ preventScroll: true });
    }, []);

    return createPortal(
        <div className={styles.root} role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <button type="button" className={styles.backdrop} onClick={onClose} aria-label="Cerrar galería" />

            <div ref={panelRef} className={styles.panel} tabIndex={-1}>
                <div className={styles.header}>
                    <div className={styles.heading}>
                        <span className={styles.number}>{project.number}</span>
                        <h3 id={titleId} className={styles.title}>
                            {project.name}
                        </h3>
                    </div>
                    <IconButton icon="close" label="Cerrar" onClick={onClose} />
                </div>

                <div className={styles.slide}>
                    {shot.src ? <img className={styles.image} src={shot.src} alt={shot.label} /> : shot.label}
                </div>

                <div className={styles.controls}>
                    <IconButton icon="chevron-left" label="Imagen anterior" onClick={() => step(-1)} />

                    <div className={styles.dots}>
                        {project.shots.map((item, i) => (
                            <button
                                key={item.label}
                                type="button"
                                className={styles.dot}
                                aria-label={`Ir a la imagen ${i + 1}`}
                                aria-current={i === index}
                                onClick={() => setIndex(i)}
                            />
                        ))}
                        <span className={styles.count}>
              {index + 1} / {total}
            </span>
                    </div>

                    <IconButton icon="chevron-right" label="Imagen siguiente" onClick={() => step(1)} />
                </div>
            </div>
        </div>,
        document.body,
    );
}