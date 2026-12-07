/**
 *projects class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/

export interface ProjectShot {
    /** Ruta de la captura. Mientras no exista, se muestra `label`. */
    src?: string;
    label: string;
}

export interface Project {
    id: string;
    number: string;
    category: string;
    name: string;
    description: string;
    tags: string[];
    shots: ProjectShot[];
}

const placeholderShots = (name: string): ProjectShot[] =>
    [1, 2, 3].map((n) => ({ label: `[Captura ${n} de ${name}]` }));

export const PROJECTS: Project[] = [
    {
        id: 'barrioapp',
        number: '01',
        category: 'SaaS',
        name: 'BarrioApp',
        description:
            'Plataforma de punto de venta y gestión para almacenes de barrio: ventas, inventario, reportes y finanzas. Arquitectura de microservicios desplegada en producción.',
        tags: ['React', 'TypeScript', 'Spring Boot', 'Node + Prisma', 'PostgreSQL', 'Redis'],
        shots: placeholderShots('BarrioApp'),
    },
    {
        id: 'bracketeo',
        number: '02',
        category: 'Personal · En desarrollo',
        name: 'Bracketeo',
        description:
            'Plataforma de torneos de videojuegos: inscripción, brackets, reporte de resultados y ranking ELO. Microservicios en varios lenguajes detrás de un gateway y un BFF.',
        tags: ['Angular', 'NestJS', 'Go', 'Spring Boot', 'Express', 'Docker'],
        shots: placeholderShots('Bracketeo'),
    },
    {
        id: 'vidalstore',
        number: '03',
        category: 'Académico · Cloud Native',
        name: 'VidalStore',
        description:
            'Caso de e-commerce para Desarrollo Cloud Native: API gateway y BFF en NestJS, mensajería con Kafka y despliegue en AWS y Azure, trabajado en equipo.',
        tags: ['NestJS','Express','Angular', 'Kafka','RabbitMQ', 'AWS', 'Azure'],
        shots: placeholderShots('VidalStore'),
    },
];