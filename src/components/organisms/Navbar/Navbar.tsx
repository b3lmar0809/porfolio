/**
 *Navbar class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { SECTIONS } from '../../../data/site';
import { useIsNarrow } from '../../../hooks/useMediaQuery';
import { useScrollAmount } from '../../../hooks/useScrollAmount';
import { useScrollLock } from '../../../hooks/useScrollLock';
import { scrollToSection } from '../../../utils/scroll';
import styles from './Navbar.module.css';

/** En el teléfono, Contacto va como un link más del menú. */
const MOBILE_LINKS = [...SECTIONS, { id: 'contacto', label: 'Contacto' }];

export function Navbar() {
    const isNarrow = useIsNarrow();
    const scrolled = useScrollAmount(160);
    const [open, setOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    // Alto del navbar cerrado, para centrar bien la sección al venir desde el menú
    const closedBottom = useRef(70);

    const menuOpen = isNarrow && open;
    useScrollLock(menuOpen);

    const toggleMenu = () => {
        if (!open && headerRef.current) {
            closedBottom.current = headerRef.current.getBoundingClientRect().bottom;
        }
        setOpen((value) => !value);
    };

    const goTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault(); // evitamos el salto brusco del #ancla
        const navBottom = menuOpen ? closedBottom.current : undefined;
        setOpen(false);
        scrollToSection(id, navBottom);
    };

    // Más transparente y difuminado mientras más se baja
    const style = {
        '--nav-alpha': 1 - 0.45 * scrolled,
        '--nav-blur': `${menuOpen ? 12 : scrolled * 4}px`,
    } as CSSProperties;

    return (
        <header id="nav" ref={headerRef} className={styles.header} style={style}>
            <nav className={styles.bar} aria-label="Principal">
                {isNarrow ? (
                    <button
                        type="button"
                        className={styles.menuButton}
                        aria-expanded={menuOpen}
                        aria-controls="menu-movil"
                        onClick={toggleMenu}
                    >
            <span className={styles.lines} aria-hidden="true">
              <span className={styles.line} />
              <span className={styles.line} />
            </span>
                        {menuOpen ? 'Cerrar' : 'Menú'}
                    </button>
                ) : (
                    <>
                        {SECTIONS.map((section, index) => (
                            <a key={section.id} href={`#${section.id}`} className={styles.link} onClick={goTo(section.id)}>
                                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                                {section.label}
                            </a>
                        ))}
                        <a href="#contacto" className={styles.cta} onClick={goTo('contacto')}>
                            Contacto
                        </a>
                    </>
                )}
            </nav>

            {isNarrow && (
                <div id="menu-movil" className={styles.menu} data-open={menuOpen}>
                    <ul className={styles.menuList}>
                        {MOBILE_LINKS.map((section, index) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    className={styles.menuLink}
                                    style={{ '--delay': `${index * 60}ms` } as CSSProperties}
                                    onClick={goTo(section.id)}
                                >
                                    <span className={styles.menuNumber}>{String(index + 1).padStart(2, '0')}</span>
                                    {section.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}