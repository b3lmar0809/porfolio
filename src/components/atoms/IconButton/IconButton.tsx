/**
 *IconButton class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { CSSProperties, RefObject } from 'react';
import { useMagnetic } from '../../../hooks/useMagnetic';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './IconButton.module.css';

interface BaseProps {
    icon: IconName;
    label: string;
    size?: number;
}

type IconButtonProps =
    | (BaseProps & { href: string; onClick?: never })
    | (BaseProps & { onClick: () => void; href?: never });

export function IconButton(props: IconButtonProps) {
    const { icon, label, size = 48 } = props;
    const magnetic = useMagnetic<HTMLElement>(0.4);

    const style = { ...magnetic.style, '--size': `${size}px` } as CSSProperties;
    const inner = (
        <span className={styles.icon} style={magnetic.innerStyle}>
      <Icon name={icon} size={size >= 60 ? 24 : 20} />
    </span>
    );

    return (
        <span className={styles.zone} {...magnetic.zoneProps}>
      {props.href !== undefined ? (
          <a
              ref={magnetic.anchorRef as RefObject<HTMLAnchorElement | null>}
              className={styles.button}
              style={style}
              href={props.href || '#'}
              target={props.href ? '_blank' : undefined}
              rel={props.href ? 'noopener noreferrer' : undefined}
              aria-label={label}
              title={label}
          >
              {inner}
          </a>
      ) : (
          <button
              ref={magnetic.anchorRef as RefObject<HTMLButtonElement | null>}
              type="button"
              className={styles.button}
              style={style}
              onClick={props.onClick}
              aria-label={label}
              title={label}
          >
              {inner}
          </button>
      )}
    </span>
    );
}