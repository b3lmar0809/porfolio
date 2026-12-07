/**
 *About class
 *
 * @version 1.0.0 - 07 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 07 dic. 2026
 *
 **/
import { CodeCard } from '../../atoms/CodeCard/CodeCard';
import { PillButton } from '../../atoms/PillButton/PillButton';
import { SocialLinks } from '../../molecules/SocialLinks/SocialLinks';
import { SITE } from '../../../data/site';
import styles from './About.module.css';

const CODE_ENTRIES = [
    { key: 'rol', value: 'Full-stack developer' },
    { key: 'estudia', value: 'Ing. en Informática @ DuocUC' },
    { key: 'ubicacion', value: 'Chile' },
    { key: 'enfoque', value: 'Backend y full-stack' },
    { key: 'aprendiendo', value: true },
];

export function About() {
    return (
        <section id="sobre-mi" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Sobre mí</h2>

                    <p className={styles.text}>
                        Soy estudiante de Ingeniería en Informática en DuocUC y desarrollador full-stack con el
                        foco puesto en el <strong>backend</strong>. Es donde más disfruto trabajar: pensar la
                        arquitectura, construir APIs y servicios sólidos, y lograr que todo lo que no se ve
                        funcione de forma ordenada y confiable.
                    </p>

                    <p className={styles.text}>
                        El <strong>frontend</strong> es mi complemento: me permite llevar cada idea hasta la
                        interfaz que usa la gente y entender el producto de principio a fin. A eso le sumo
                        conocimientos de <strong>cloud en AWS</strong>, para desplegar, escalar y mantener en
                        producción lo que construyo.
                    </p>

                    <div className={styles.actions}>
                        <PillButton
                            variant="solid"
                            icon="download"
                            magnetic={0.22}
                            href={SITE.cvUrl}
                            download="CV-Matias-Belmar.pdf"
                        >
                            Descargar CV
                        </PillButton>
                        <SocialLinks size={48} feedback="inline" />
                    </div>
                </div>

                <div className={styles.code}>
                    <CodeCard filename="matias.ts" variable="matias" entries={CODE_ENTRIES} />
                </div>
            </div>
        </section>
    );
}