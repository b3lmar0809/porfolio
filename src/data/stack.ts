/**
 *stack class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import angular from '../assets/logos/angular.svg';
import aws from '../assets/logos/aws.svg';
import azure from '../assets/logos/azure.svg';
import css from '../assets/logos/css.svg';
import docker from '../assets/logos/docker.svg';
import express from '../assets/logos/express.svg';
import git from '../assets/logos/git.svg';
import githubActions from '../assets/logos/github-actions.svg';
import go from '../assets/logos/go.svg';
import grafana from '../assets/logos/grafana.svg';
import helm from '../assets/logos/helm.svg';
import java from '../assets/logos/java.svg';
import javascript from '../assets/logos/javascript.svg';
import jwt from '../assets/logos/jwt.svg';
import k6 from '../assets/logos/k6.svg';
import kafka from '../assets/logos/kafka.svg';
import kubernetes from '../assets/logos/kubernetes.svg';
import nestjs from '../assets/logos/nestjs.svg';
import nginx from '../assets/logos/nginx.svg';
import nodejs from '../assets/logos/nodejs.svg';
import postgresql from '../assets/logos/postgresql.svg';
import postman from '../assets/logos/postman.svg';
import prisma from '../assets/logos/prisma.svg';
import prometheus from '../assets/logos/prometheus.svg';
import python from '../assets/logos/python.svg';
import rabbitmq from '../assets/logos/rabbitmq.svg';
import react from '../assets/logos/react.svg';
import redis from '../assets/logos/redis.svg';
import spring from '../assets/logos/spring.svg';
import supabase from '../assets/logos/supabase.svg';
import typeorm from '../assets/logos/typeorm.svg';
import typescript from '../assets/logos/typescript.svg';
import vercel from '../assets/logos/vercel.svg';
import vite from '../assets/logos/vite.svg';

/** Íconos propios para lo que no tiene logo oficial (se dibujan en la Parte 3). */
export type GenericIcon =
    | 'sql'
    | 'atomic'
    | 'oauth'
    | 'cognito'
    | 'amplify'
    | 'cookies'
    | 'render'
    | 'compose'
    | 'monolith'
    | 'microservices'
    | 'gateway'
    | 'bff'
    | 'events';

export interface Tech {
    name: string;
    /** Texto extra que aparece al pasar el cursor. */
    detail?: string;
    /** Marca la tecnología como "En aprendizaje". */
    learning?: boolean;
    /** Logo oficial (URL del SVG). */
    logo?: string;
    /** Ícono propio, si no hay logo. */
    icon?: GenericIcon;
}

export interface StackCategory {
    id: string;
    number: string;
    title: string;
    items: Tech[];
}

export const STACK: StackCategory[] = [
    {
        id: 'lenguajes',
        number: '01',
        title: 'Lenguajes',
        items: [
            { name: 'TypeScript', logo: typescript },
            { name: 'JavaScript', logo: javascript },
            { name: 'Java', logo: java },
            { name: 'Python', logo: python },
            { name: 'SQL', icon: 'sql' },
            { name: 'Go', logo: go, learning: true },
        ],
    },
    {
        id: 'backend',
        number: '02',
        title: 'Backend',
        items: [
            { name: 'Spring Boot', logo: spring },
            { name: 'Spring Cloud Gateway', logo: spring },
            { name: 'Node.js', logo: nodejs },
            { name: 'Express', logo: express },
            { name: 'NestJS', logo: nestjs },
        ],
    },
    {
        id: 'frontend',
        number: '03',
        title: 'Frontend',
        items: [
            { name: 'React', logo: react },
            { name: 'Vite', logo: vite },
            { name: 'Angular', logo: angular, learning: true },
            { name: 'CSS Modules', logo: css },
            { name: 'Atomic Design', icon: 'atomic' },
        ],
    },
    {
        id: 'datos',
        number: '04',
        title: 'Bases de datos y ORM',
        items: [
            { name: 'PostgreSQL', logo: postgresql },
            { name: 'Redis', logo: redis },
            { name: 'Supabase', logo: supabase },
            { name: 'Prisma', logo: prisma },
            { name: 'TypeORM', logo: typeorm },
        ],
    },
    {
        id: 'mensajeria',
        number: '05',
        title: 'Mensajería y eventos',
        items: [
            { name: 'RabbitMQ', logo: rabbitmq, detail: 'Clúster · colas DLQ · idempotencia' },
            { name: 'Apache Kafka', logo: kafka, learning: true },
        ],
    },
    {
        id: 'seguridad',
        number: '06',
        title: 'Autenticación y seguridad',
        items: [
            { name: 'JWT / JWKS', logo: jwt },
            { name: 'OAuth2 con scopes', icon: 'oauth' },
            { name: 'AWS Cognito', icon: 'cognito' },
            { name: 'Supabase Auth', logo: supabase },
            { name: 'Amplify', icon: 'amplify' },
            { name: 'Cookies HttpOnly', icon: 'cookies' },
        ],
    },
    {
        id: 'cloud',
        number: '07',
        title: 'Cloud',
        items: [
            { name: 'AWS', logo: aws, detail: 'Cognito · Lambda · EC2 · EKS · ECR · VPC · SSM' },
            { name: 'Render', icon: 'render' },
            { name: 'Vercel', logo: vercel },
            { name: 'Azure', logo: azure, learning: true },
        ],
    },
    {
        id: 'devops',
        number: '08',
        title: 'DevOps y observabilidad',
        items: [
            { name: 'Docker', logo: docker },
            { name: 'Docker Compose', icon: 'compose' },
            { name: 'Kubernetes', logo: kubernetes, detail: 'EKS · HPA' },
            { name: 'Helm', logo: helm },
            { name: 'GitHub Actions', logo: githubActions, detail: 'CI/CD' },
            { name: 'Nginx', logo: nginx },
            { name: 'Prometheus', logo: prometheus },
            { name: 'Grafana', logo: grafana },
            { name: 'k6', logo: k6, detail: 'Pruebas de carga' },
        ],
    },
    {
        id: 'arquitectura',
        number: '09',
        title: 'Arquitectura',
        items: [
            { name: 'Monolítico', icon: 'monolith' },
            { name: 'Microservicios', icon: 'microservices' },
            { name: 'API Gateway', icon: 'gateway' },
            { name: 'BFF', icon: 'bff' },
            { name: 'Arquitectura orientada a eventos', icon: 'events' },
        ],
    },
    {
        id: 'herramientas',
        number: '10',
        title: 'Herramientas',
        items: [
            { name: 'Git / GitHub', logo: git, detail: 'Git Flow · Conventional Commits' },
            { name: 'Postman / curl', logo: postman },
        ],
    },
];