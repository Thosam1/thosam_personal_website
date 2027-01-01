import Image from 'next/image'
import { FiChevronDown } from 'react-icons/fi'
import CustomLink from '@/components/markdown/CustomLink';
import IProject from '../../data/portfolio/projects/interface_project';

export default function ProjectCard({ project }: Readonly<{ project: IProject }>) {
	return (
		<article className="overflow-hidden rounded-md border border-border-default bg-bg-elevated">
			<Image
				src={project.images[0]}
				alt={project.title}
				width={800}
				height={450}
				sizes="(min-width: 640px) 360px, 100vw"
				className={`aspect-video w-full border-b border-border-default object-cover ${project.imagePosition ?? 'object-top'}`}
			/>
			<div className="space-y-3 p-4">
				<h3 className="font-semibold leading-snug text-text-primary">{project.title}</h3>
				<ul className="flex flex-wrap gap-1.5">
					{project.tags.map((tag) => <li key={tag} className="rounded bg-bg-highlight px-2 py-0.5 text-xs">{tag}</li>)}
				</ul>
				<details className="group text-sm">
					<summary className="flex cursor-pointer list-none items-center gap-1 text-text-primary hover:text-accent focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
						Details <FiChevronDown aria-hidden className="transition-transform group-open:rotate-180" />
					</summary>
					<p className="pt-2 font-light leading-relaxed">{project.description}</p>
				</details>
				<div className="flex flex-wrap gap-4 text-sm">
					{project.demoLink !== '' &&
						<CustomLink href={project.demoLink}>View Demo</CustomLink>
					}
					{project.pdfLink &&
						<CustomLink href={project.pdfLink}>Download PDF</CustomLink>
					}
					<CustomLink href={project.githubLink}>View Source</CustomLink>
				</div>
			</div>
		</article>
	);
};
