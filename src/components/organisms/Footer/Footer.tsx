/**
 *Footer class
 *
 * @version 1.0.0 - 08 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 08 dic. 2026
 *
 **/
import { SITE } from '../../../data/site';
import styles from './Footer.module.css';

/** Se calcula una sola vez, al cargar el archivo. */
const YEAR = new Date().getFullYear();

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p className={styles.text}>
                    © {YEAR} {SITE.name} {SITE.surname}
                </p>
                <p className={styles.text}>Hecho con café y TypeScript</p>
            </div>
        </footer>
    );
}