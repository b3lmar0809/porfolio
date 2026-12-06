/**
 *ProjectCard class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import type { Project } from '../../../data/projects';
import { PillButton } from '../../atoms/PillButton/PillButton';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    project: Project;
    /** Se llama al presionar "Ver proyecto" (abre la galería). */
    onView: (project: Project) => void;
}

export function ProjectCard({ project, onView }: ProjectCardProps) {
    const cover = project.shots[0];

    return (
        <article className={styles.card}>
            <div className={styles.media}>
                {cover?.src ? (
                    <img className={styles.image} src={cover.src} alt={`Captura de ${project.name}`} />
                ) : (
                    <span className={styles.placeholder}>{cover?.label ?? project.name}</span>
                )}
            </div>

            <div className={styles.body}>
                <p className={styles.meta}>
                    <span className={styles.number}>{project.number}</span>
                    <span>{project.category}</span>
                </p>
                <h3 className={styles.title}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>
                <p className={styles.tags}>{project.tags.join(' · ')}</p>
                <div className={styles.actions}>
                    <PillButton
                        size="sm"
                        icon="eye"
                        onClick={() => onView(project)}
                        ariaLabel={`Ver capturas de ${project.name}`}
                    >
                        Ver proyecto
                    </PillButton>
                </div>
            </div>
        </article>
    );
}