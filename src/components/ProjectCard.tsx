'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { FiArrowUpRight } from 'react-icons/fi'
import IProject from '../../data/portfolio/projects/interface_project'

export default function ProjectCard({ project }: Readonly<{ project: IProject }>) {
	const links = [
		{ name: 'View Demo', href: project.demoLink },
		{ name: 'View Report', href: project.pdfLink },
		{ name: 'View Source', href: project.githubLink },
	].filter(({ href }) => href)

	return (
		<article className="grid items-start gap-4 border-b border-border-default py-7 last:border-0 sm:grid-cols-[18rem_1fr] sm:gap-6">
			<Image
				src={project.images[0]}
				alt={project.title}
				width={800}
				height={600}
				sizes="(min-width: 640px) 288px, 100vw"
				className={`aspect-4/3 w-full rounded-md border border-border-default object-cover ${project.imagePosition ?? 'object-top'}`}
			/>
			{/* As tall as the picture (18rem at 4:3) until "Read more" opens */}
			<div className="flex flex-col gap-2.5 sm:min-h-54">
				<h3 className="font-semibold leading-snug text-text-primary sm:-mt-0.5">{project.title}</h3>
				<Description text={project.description} title={project.title} />
				<div className="mt-auto space-y-1.5">
					<ul className="flex flex-wrap gap-1.5">
						{project.tags.map((tag) => <li key={tag} className="rounded bg-bg-highlight px-2 py-0.5 text-xs">{tag}</li>)}
					</ul>
					<div className="-mb-1 flex flex-wrap gap-x-5 text-sm font-medium text-text-primary">
						{links.map(({ name, href }) => (
							<a key={name} href={href} aria-label={`${name}: ${project.title}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-1 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent">
								{name}<FiArrowUpRight aria-hidden className="text-text-secondary" />
							</a>
						))}
					</div>
				</div>
			</div>
		</article>
	)
}

function Description({ text, title }: Readonly<{ text: string; title: string }>) {
	const ref = useRef<HTMLParagraphElement>(null)
	const [open, setOpen] = useState(false)
	const [clipped, setClipped] = useState(true)

	// Only offer "Read more" while the three lines really cut the text off
	useEffect(() => {
		const paragraph = ref.current
		if (!paragraph || open) return
		const observer = new ResizeObserver(() => setClipped(paragraph.scrollHeight > paragraph.clientHeight + 1))
		observer.observe(paragraph)
		return () => observer.disconnect()
	}, [open])

	return (
		<div className="text-sm">
			<p ref={ref} data-clamp className={`font-light leading-relaxed ${open ? '' : 'line-clamp-3'}`}>{text}</p>
			{clipped &&
				<button type="button" aria-expanded={open} aria-label={`${open ? 'Show less' : 'Read more'}: ${title}`} onClick={() => setOpen(!open)} className="cursor-pointer py-0.5 font-medium text-text-primary underline decoration-text-subdued underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">
					{open ? 'Show less' : 'Read more'}
				</button>
			}
		</div>
	)
}
