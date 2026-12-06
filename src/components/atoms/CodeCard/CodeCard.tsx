/**
 *CodeCard class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import styles from './CodeCard.module.css';

export interface CodeEntry {
    key: string;
    value: string | boolean;
}

interface CodeCardProps {
    filename: string;
    variable: string;
    entries: CodeEntry[];
}

/** Tarjeta tipo editor que muestra un objeto de TypeScript. */
export function CodeCard({ filename, variable, entries }: CodeCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.bar} aria-hidden="true">
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.file}>{filename}</span>
            </div>
            <div className={styles.code}>
                <div>
                    <span className={styles.keyword}>const</span> {variable} = {'{'}
                </div>
                {entries.map(({ key, value }) => (
                    <div key={key} className={styles.indent}>
                        {key}:{' '}
                        {typeof value === 'string' ? (
                            <span className={styles.string}>'{value}'</span>
                        ) : (
                            <span className={styles.keyword}>{String(value)}</span>
                        )}
                        ,
                    </div>
                ))}
                <div>{'};'}</div>
            </div>
        </div>
    );
}