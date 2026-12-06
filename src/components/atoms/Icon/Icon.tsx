/**
 *Icon class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { ReactNode } from 'react';

export type IconName =
    | 'github'
    | 'linkedin'
    | 'instagram'
    | 'mail'
    | 'download'
    | 'arrow-right'
    | 'eye'
    | 'close'
    | 'chevron-left'
    | 'chevron-right';

/** Íconos de interfaz de línea fina (viewBox 24×24). */
const PATHS: Record<IconName, ReactNode> = {
    github: (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    ),
    linkedin: (
        <>
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
        </>
    ),
    instagram: (
        <>
            <path d="M3.5 9a2 2 0 0 1 2-2h2.3l1.4-2.2h5.6L16.2 7h2.3a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
            <circle cx="12" cy="13" r="3.6" />
        </>
    ),
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
        </>
    ),
    download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
    'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
    eye: (
        <>
            <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
            <circle cx="12" cy="12" r="2.8" />
        </>
    ),
    close: <path d="M6 6l12 12M18 6L6 18" />,
    'chevron-left': <path d="M15 6l-6 6 6 6" />,
    'chevron-right': <path d="M9 6l6 6-6 6" />,
};

interface IconProps {
    name: IconName;
    size?: number;
    strokeWidth?: number;
}

export function Icon({ name, size = 20, strokeWidth = 1.6 }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {PATHS[name]}
        </svg>
    );
}
