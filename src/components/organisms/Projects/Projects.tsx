/**
 *Projects class
 *
 * @version 1.0.0 - 07 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 07 dic. 2026
 *
 **/
import { useCallback, useState } from 'react';
import { PROJECTS, type Project } from '../../../data/projects';
import { ProjectCard } from '../../molecules/ProjectCard/ProjectCard';
import { Gallery } from '../Gallery/Gallery';
import styles from './Projects.module.css';

export function Projects() {
    // null = galería cerrada; si hay un proyecto, la galería está abierta con ese proyecto
    const [active, setActive] = useState<Project | null>(null);
    const closeGallery = useCallback(() => setActive(null), []);

    return (
        <section id="proyectos" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Mis proyectos</h2>

                <div className={styles.grid}>
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.id} project={project} onView={setActive} />
                    ))}
                </div>
            </div>

            {active && <Gallery key={active.id} project={active} onClose={closeGallery} />}
        </section>
    );
}