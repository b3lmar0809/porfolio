/**
 *TechTile class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { RefObject } from 'react';
import type { Tech } from '../../../data/stack';
import { useMagnetic } from '../../../hooks/useMagnetic';
import { GenericIcon } from '../GenericIcon/GenericIcon';
import styles from './TechTile.module.css';

interface TechTileProps {
    tech: Tech;
}

export function TechTile({ tech }: TechTileProps) {
    const magnetic = useMagnetic<HTMLDivElement>(0.35);
    const tip = tech.learning ? 'En aprendizaje' : tech.detail;

    return (
        //solo es enfocable con Tab si tiene una nota que mostrar
        <li className={styles.item} tabIndex={tip ? 0 : undefined} {...magnetic.zoneProps}>
            <div
                ref={magnetic.anchorRef as RefObject<HTMLDivElement | null>}
                className={styles.tile}
                style={magnetic.style}
            >
        <span className={styles.icon} style={magnetic.innerStyle}>
          {tech.logo ? (
              <img src={tech.logo} alt="" width={30} height={30} />
          ) : (
              tech.icon && <GenericIcon name={tech.icon} />
          )}
        </span>
            </div>
            <span className={styles.name}>{tech.name}</span>
            {tip && <span className={styles.tip}>{tip}</span>}
        </li>
    );
}