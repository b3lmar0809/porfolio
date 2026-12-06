/**
 *GenericIcon class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { ReactNode } from 'react';
import type { GenericIcon as GenericIconName } from '../../../data/stack';

/** Punto relleno reutilizable. */
const Dot = ({ cx, cy, r = 1.2 }: { cx: number; cy: number; r?: number }) => (
    <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
);

const CLOUD = 'M7.5 18h9a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.6 9.6 4.2 4.2 0 0 0 7.5 18z';

/** Íconos propios para lo que no tiene logo oficial. */
const SHAPES: Record<GenericIconName, ReactNode> = {
    sql: (
        <>
            <rect x="4" y="5" width="16" height="14" rx="2.5" />
            <path d="M4 10h16M4 14.5h16M10 10v9" />
        </>
    ),
    atomic: (
        <>
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <rect x="8" y="8" width="8" height="8" rx="1.5" />
            <Dot cx={12} cy={12} r={1} />
        </>
    ),
    oauth: (
        <>
            <circle cx="8" cy="12" r="3.6" />
            <path d="M11.6 12H20M17 12v3M20 12v2.2" />
            <Dot cx={8} cy={12} r={1} />
        </>
    ),
    cognito: (
        <>
            <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
            <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
        </>
    ),
    amplify: <path d="M4 18h16M7 14.5h10M10 11h4M12 6v2.5" />,
    cookies: (
        <>
            <circle cx="12" cy="12" r="8" />
            <Dot cx={9.5} cy={10} r={1.1} />
            <Dot cx={14.5} cy={9.5} r={1.1} />
            <Dot cx={13} cy={14.5} r={1.1} />
        </>
    ),
    render: (
        <>
            <path d={CLOUD} />
            <Dot cx={12} cy={14} r={1.4} />
        </>
    ),
    compose: (
        <>
            <rect x="3.5" y="11" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="11" width="7" height="7" rx="1.5" />
            <rect x="8.5" y="4" width="7" height="6" rx="1.5" />
        </>
    ),
    monolith: (
        <>
            <rect x="5" y="4" width="14" height="16" rx="2.5" />
            <path d="M9 9h6M9 12.5h6M9 16h3" />
        </>
    ),
    microservices: (
        <>
            <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </>
    ),
    gateway: (
        <>
            <path d="M4 12h5M15 7.5l5-2.5M15 16.5l5 2.5M15 12h5" />
            <rect x="9" y="7" width="6" height="10" rx="1.5" />
        </>
    ),
    bff: (
        <>
            <rect x="9" y="4" width="6" height="16" rx="1.5" />
            <path d="M3.5 12H9M15 8h5.5M15 16h5.5" />
        </>
    ),
    events: (
        <>
            <Dot cx={12} cy={12} r={1.8} />
            <path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6" />
        </>
    ),
};

interface GenericIconProps {
    name: GenericIconName;
    size?: number;
}

export function GenericIcon({ name, size = 24 }: GenericIconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {SHAPES[name]}
        </svg>
    );
}