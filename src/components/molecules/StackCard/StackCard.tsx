/**
 *StackCard class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { StackCategory } from '../../../data/stack';
import { TechTile } from '../../atoms/TechTile/TechTile';
import styles from './StackCard.module.css';

interface StackCardProps {
    category: StackCategory;
}

export function StackCard({ category }: StackCardProps) {
    return (
        <article className={styles.card}>
            <header className={styles.header}>
                <span className={styles.number}>{category.number}</span>
                <h3 className={styles.title}>{category.title}</h3>
            </header>
            <ul className={styles.list}>
                {category.items.map((tech) => (
                    <TechTile key={tech.name} tech={tech} />
                ))}
            </ul>
        </article>
    );
}