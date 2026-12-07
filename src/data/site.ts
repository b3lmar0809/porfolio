/**
 *site class
 *
 * @version 1.1.0 - 07 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/

export const SITE = {
    name: 'Matías',
    surname: 'Belmar',
    github: 'https://github.com/b3lmar0809',
    linkedin: '',
    instagram: '',
    cvUrl: '/CV-Matias-Belmar.pdf',
} as const;

export const getEmail = (): string => ['mati.belmar0625', 'gmail.com'].join('@');

export const SECTIONS = [
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'stack', label: 'Stack' },
] as const;