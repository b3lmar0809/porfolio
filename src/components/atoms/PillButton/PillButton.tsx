/**
 *PillButton class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { ReactNode, RefObject } from 'react';
import { useMagnetic } from '../../../hooks/useMagnetic';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './PillButton.module.css';

interface PillButtonProps {
    children: ReactNode;
    variant?: 'solid' | 'outline';
    size?: 'md' | 'sm';
    icon?: IconName;
    magnetic?: number;
    href?: string;
    download?: string;
    onClick?: () => void;
    ariaLabel?: string;
}

export function PillButton({
                               children,
                               variant = 'outline',
                               size = 'md',
                               icon,
                               magnetic = 0,
                               href,
                               download,
                               onClick,
                               ariaLabel,
                           }: PillButtonProps) {
    const effect = useMagnetic<HTMLElement>(magnetic);
    const className = `${styles.pill} ${styles[size]} ${styles[variant]}`;
    const content = (
        <>
            {children}
            {icon && (
                <span className={styles.icon} style={effect.innerStyle}>
          <Icon name={icon} size={16} />
        </span>
            )}
        </>
    );

    return (
        <span className={styles.zone} {...effect.zoneProps}>
      {href !== undefined ? (
          <a
              ref={effect.anchorRef as RefObject<HTMLAnchorElement | null>}
              className={className}
              style={effect.style}
              href={href || '#'}
              download={download}
              aria-label={ariaLabel}
          >
              {content}
          </a>
      ) : (
          <button
              ref={effect.anchorRef as RefObject<HTMLButtonElement | null>}
              type="button"
              className={className}
              style={effect.style}
              onClick={onClick}
              aria-label={ariaLabel}
          >
              {content}
          </button>
      )}
    </span>
    );
}