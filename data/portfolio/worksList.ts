export interface IWork {
    company: string;
    role: string;
    dates: string;
    logo: string;
    description: string;
}

const worksList: IWork[] = [
    {
        company: 'Amperecloud',
        role: 'Software Engineer',
        dates: 'Feb 2026 – Jul 2026',
        logo: '/portfolio/logos/amperecloud.png',
        description: 'Building microservices to accelerate the transition to renewable energies.',
    },
    {
        company: 'ETH Zurich · Scalable Parallel Computing Lab (SPCL)',
        role: 'Graduate Researcher',
        dates: 'Oct 2025 – Feb 2026',
        logo: '/portfolio/logos/eth.png',
        description: 'Researching ethical reasoning and alignment in large language models, implementing reasoning strategies in a modular graph-based framework and evaluating them on public moral-reasoning benchmarks.',
    },
    {
        company: 'Adnovum',
        role: 'Software Engineer Intern',
        dates: 'Feb 2024 – Jul 2024',
        logo: '/portfolio/logos/adnovum.png',
        description: 'Developed Java Spring Boot microservices and data-ingestion pipelines, contributing to automated testing, CI/CD workflows, and production deployments in a cross-functional engineering team.',
    },
    {
        company: 'EPFL · INDY Lab',
        role: 'Undergraduate Researcher',
        dates: 'Jan 2023 – Jun 2023',
        logo: '/portfolio/logos/epfl-logo.png',
        description: 'Bachelor thesis at INDY Lab on bandit algorithms for recommendation systems, evaluating their performance in simulations and on Amazon Music data.',
    },
    {
        company: "CVAJ · Centre vaudois d'aide à la jeunesse",
        role: 'Private Tutor, Mathematics & Science',
        dates: 'Jan 2015 – May 2023',
        logo: '/portfolio/logos/cvaj.png',
        description: 'Tutored 20+ students in mathematics, physics, and science, adapting explanations to individual learning styles and helping students build confidence and problem-solving skills.',
    },
    {
        company: 'EPFL',
        role: 'Teaching Assistant, Linear Algebra',
        dates: 'Sep 2021 – Dec 2021',
        logo: '/portfolio/logos/epfl-logo.png',
        description: 'Led problem-solving sessions for undergraduate linear algebra, helping students develop a stronger understanding of core mathematical concepts.',
    },
];

export default worksList;
