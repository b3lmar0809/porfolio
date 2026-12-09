/**
 *Stack class
 *
 * @version 1.0.0 - 08 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 08 dic. 2026
 *
 **/
import { STACK } from '../../../data/stack';
import { StackCard } from '../../molecules/StackCard/StackCard';
import styles from './Stack.module.css';

export function Stack() {
    return (

        /*
        *  LATIN MAFIA
        *
        *  No me siento mal, me siento raro
        *  Es diferente, eso sí, lo tengo claro
        *  Prendo un cigarro, y yo ya no fumo
        *  Pero si a ti te gusta, ven, te paso el humo
        *
        * */
        <section id="stack" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Mi stack</h2>

                <div className={styles.grid}>
                    {STACK.map((category) => (
                        <StackCard key={category.id} category={category} />
                    ))}
                </div>
            </div>
        </section>
    );
}