import { CSSProperties } from 'react'
import { IconType } from 'react-icons'
import { FaDatabase, FaJava } from 'react-icons/fa'
import { SiDocker, SiGrafana, SiKubernetes, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiPytorch, SiRabbitmq, SiReact, SiRedis, SiSpringboot, SiTypescript, SiVuedotjs } from 'react-icons/si'

export const SKILLS: { name: string; Icon: IconType; color?: string }[] = [
    { name: 'Python', Icon: SiPython, color: '#3776AB' },
    { name: 'PyTorch', Icon: SiPytorch, color: '#EE4C2C' },
    { name: 'SQL', Icon: FaDatabase, color: '#64748B' },
    { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
    { name: 'Java', Icon: FaJava, color: '#E76F00' },
    { name: 'Spring Boot', Icon: SiSpringboot, color: '#6DB33F' },
    { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
    { name: 'React', Icon: SiReact, color: '#149ECA' },
    { name: 'React Native', Icon: SiReact, color: '#149ECA' },
    { name: 'Next.js', Icon: SiNextdotjs },
    { name: 'Vue.js', Icon: SiVuedotjs, color: '#4FC08D' },
    { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
    { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
    { name: 'Redis', Icon: SiRedis, color: '#FF4438' },
    { name: 'RabbitMQ', Icon: SiRabbitmq, color: '#FF6600' },
    { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
    { name: 'Kubernetes', Icon: SiKubernetes, color: '#326CE5' },
    { name: 'Grafana', Icon: SiGrafana, color: '#F46800' },
]

export default function Skills() {
    return (
        <ul className="flex flex-wrap gap-2 pt-5">
            {SKILLS.map(({ name, Icon, color }) => (
                <li
                    key={name}
                    style={{ '--brand': color ?? 'var(--text-primary)' } as CSSProperties}
                    className="inline-flex cursor-default items-center gap-2 rounded-md border border-border-default bg-bg-elevated px-3 py-1.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-(--brand) hover:shadow-md motion-safe:hover:-translate-y-1"
                >
                    <Icon aria-hidden color={color} />{name}
                </li>
            ))}
        </ul>
    )
}
