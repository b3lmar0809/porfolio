/**
 *SocialLinks class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { getEmail, SITE } from '../../../data/site';
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard';
import { IconButton } from '../../atoms/IconButton/IconButton';
import styles from './SocialLinks.module.css';

interface SocialLinksProps {
    size?: number;
    showInstagram?: boolean;
    /** 'inline': aviso al lado (Sobre mí) · 'below': aviso debajo (Contacto). */
    feedback?: 'inline' | 'below';
}

export function SocialLinks({ size = 48, showInstagram = false, feedback = 'inline' }: SocialLinksProps) {
    const { copied, copy } = useCopyToClipboard();

    return (
        <div className={`${styles.wrap} ${feedback === 'below' ? styles.below : ''}`}>
            <div className={styles.row} style={{ gap: size >= 60 ? 26 : 14 }}>
                <IconButton icon="github" label="GitHub" href={SITE.github} size={size} />
                <IconButton icon="linkedin" label="LinkedIn" href={SITE.linkedin} size={size} />
                {showInstagram && <IconButton icon="instagram" label="Instagram" href={SITE.instagram} size={size} />}
                <IconButton icon="mail" label="Copiar correo" onClick={() => copy(getEmail())} size={size} />
            </div>
            {/* aria-live: los lectores de pantalla anuncian el texto cuando aparece */}
            <p aria-live="polite" className={styles.copied} key={String(copied)}>
                {copied ? 'Correo copiado' : ''}
            </p>
        </div>
    );
}