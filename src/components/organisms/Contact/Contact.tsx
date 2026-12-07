/**
 *Contact class
 *
 * @version 1.0.0 - 07 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 07 dic. 2026
 *
 **/
import { SocialLinks } from '../../molecules/SocialLinks/SocialLinks';
import styles from './Contact.module.css';

export function Contact() {
    return (
        <section id="contacto" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Hablemos</h2>
                <p className={styles.text}>
                    ¿Tienes un proyecto o una oportunidad? Encuéntrame en cualquiera de estos canales.
                </p>
                <div className={styles.links}>
                    <SocialLinks size={64} showInstagram feedback="below" />
                </div>
            </div>
        </section>
    );
}