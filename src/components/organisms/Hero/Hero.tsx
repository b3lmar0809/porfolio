/**
 *Hero class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useMemo, useRef } from 'react';
import perfil from '../../../assets/perfil.webp';
import { SITE } from '../../../data/site';
import { useHeroScroll } from '../../../hooks/useHeroScroll';
import { useIsNarrow } from '../../../hooks/useMediaQuery';
import { getHeroLayout, getHeroPhases, lerp } from './heroLayout';
import styles from './Hero.module.css';

const px = (value: number) => `${Math.round(value)}px`;

export function Hero() {
    const trackRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const narrow = useIsNarrow();
    const { progress, exit, width, height, navBottom } = useHeroScroll(trackRef, stageRef);

    // La posición inicial solo cambia si cambia el tamaño de la pantalla
    const layout = useMemo(
        () => getHeroLayout(width, height, navBottom, narrow),
        [width, height, navBottom, narrow],
    );
    const phase = getHeroPhases(progress);
    const { photoWidth, photoHeight, photoLeft, photoTop, fontSize } = layout;

    // crece desde su caja inicial hasta la pantalla completa
    const photoStyle = {
        left: px(lerp(photoLeft, 0, phase.grow)),
        top: px(lerp(photoTop, 0, phase.grow)),
        width: px(lerp(photoWidth, width, phase.grow)),
        height: px(lerp(photoHeight, height, phase.grow)),
        // Parallax: al salir de la escena, la foto baja a la mitad de velocidad
        transform: `translate3d(0, ${px(exit * 0.5)}, 0)`,
    };
    const imageScale = 1.1 - 0.1 * phase.grow + 0.08 * (exit / height);

    //nombre y apellido
    const slide = phase.names * width * 0.75;
    const nameBase = {
        fontSize: px(fontSize),
        padding: `${px(fontSize * 0.22)} ${px(fontSize * 0.4)}`,
        opacity: 1 - phase.names,
    };
    const firstStyle = {
        ...nameBase,
        left: narrow ? '16px' : 'auto',
        right: narrow ? 'auto' : px(width - (photoLeft + photoWidth * 0.2)),
        top: px(narrow ? photoTop - fontSize * 0.55 : photoTop + photoHeight * 0.08),
        transform: `translate3d(${px(-slide)}, 0, 0)`,
    };
    const lastStyle = {
        ...nameBase,
        left: narrow ? 'auto' : px(photoLeft + photoWidth * 0.8),
        right: narrow ? '16px' : 'auto',
        top: px(narrow ? photoTop + photoHeight - fontSize * 0.85 : photoTop + photoHeight * 0.7),
        transform: `translate3d(${px(slide)}, 0, 0)`,
    };

    const sideMargin = narrow ? 24 : width * 0.035;
    const captionStyle = {
        left: px(sideMargin),
        right: px(sideMargin),
        bottom: px(narrow ? 36 : width * 0.03),
        fontSize: px(narrow ? 14 : Math.max(16, Math.min(24, width * 0.014))),
        opacity: phase.caption,
        transform: `translate3d(0, ${px((1 - phase.caption) * 16)}, 0)`,
    };

    return (
        <section id="inicio" ref={trackRef} className={styles.track}>
            <div id="inicio-escena" ref={stageRef} className={styles.stage}>
                <div className={styles.photo} style={photoStyle}>
                    <img
                        className={styles.image}
                        src={perfil}
                        alt={`Retrato de ${SITE.name} ${SITE.surname}`}
                        style={{ transform: `scale(${imageScale.toFixed(3)})` }}
                    />
                </div>

                <h1 className={styles.title}>
          <span className={`${styles.name} ${styles.first}`} style={firstStyle}>
            {SITE.name}
          </span>{' '}
                    <span className={`${styles.name} ${styles.last}`} style={lastStyle}>
            {SITE.surname}
          </span>
                </h1>

                <div className={styles.scrim} style={{ opacity: phase.caption }} aria-hidden="true" />

                <div className={styles.caption} style={captionStyle}>
                    <p>Desarrollo backend y full-stack</p>
                    <p>Portafolio 2026</p>
                </div>

                <p className={styles.hint} style={{ opacity: phase.hint }} aria-hidden="true">
                    Desliza
                </p>
            </div>
        </section>
    );
}