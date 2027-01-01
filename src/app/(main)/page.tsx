import { ReactNode } from 'react';
import Image from 'next/image'
import Link from 'next/link';
import { EMAIL_LINK, FULL_NAME, GITHUB_LINK, INSTAGRAM_LINK, LINKEDIN_LINK, NEWSLETTER_LINK, TAGLINE, X_LINK, YOUTUBE_LINK } from '@/constants';
import ExpandableRow from '@/components/ExpandableRow';
import LatestVideos from '@/components/LatestVideos';
import Polaroid from '@/components/Polaroid';
import ProjectCard from '@/components/ProjectCard';
import Skills from '@/components/Skills';
import SocialLinks from '@/components/SocialLinks';
import ArrowLink from '@/components/ArrowLink';
import volunteeringList from '../../../data/portfolio/volunteeringList';
import worksList from '../../../data/portfolio/worksList';
import { COURSE_TOPICS, courseTopic, schoolsList, summerPrograms } from '../../../data/portfolio/education/schoolsList';
import { anchor } from '@/utils/slugify';
import { BUDDHIST_STUDIES } from '@/utils/search';
import IProject from '../../../data/portfolio/projects/interface_project';
import researchProjectsList from '../../../data/portfolio/projects/researchProjectsList';
import softwareProjectsList from '../../../data/portfolio/projects/softwareProjectsList';

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${process.env.WEBSITE_URL}/#website`,
            url: process.env.WEBSITE_URL,
            name: FULL_NAME,
            inLanguage: 'en',
            publisher: { '@id': `${process.env.WEBSITE_URL}/#person` },
        },
        {
            '@type': 'Person',
            '@id': `${process.env.WEBSITE_URL}/#person`,
            name: FULL_NAME,
            alternateName: 'tho_norlha',
            url: process.env.WEBSITE_URL,
            image: `${process.env.WEBSITE_URL}/home/thosam-nepal.webp`,
            sameAs: [GITHUB_LINK, LINKEDIN_LINK, YOUTUBE_LINK, INSTAGRAM_LINK, X_LINK, NEWSLETTER_LINK],
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'EPFL', url: 'https://www.epfl.ch' },
            affiliation: { '@type': 'CollegeOrUniversity', name: 'ETH Zurich', url: 'https://ethz.ch' },
        },
        {
            '@type': 'ProfilePage',
            '@id': `${process.env.WEBSITE_URL}/#profile`,
            url: process.env.WEBSITE_URL,
            isPartOf: { '@id': `${process.env.WEBSITE_URL}/#website` },
            mainEntity: { '@id': `${process.env.WEBSITE_URL}/#person` },
        },
    ],
}

export default function Home() {
    return (
        <div className="mx-auto max-w-3xl px-6 pb-20 pt-28">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
            <Hero />
            <About />
            <LatestVideos />
            <WorkExperience />
            <Education />
            <Volunteering />
            <Section title="Skills"><Skills /></Section>
            <Projects title="Research & AI/ML Experience" projects={researchProjectsList()} />
            <Projects title="Software Engineering Experience" projects={softwareProjectsList()} />
        </div>
    )
}

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
    <section id={anchor(title)} className="pt-14">
        <h2 className="border-b border-border-default pb-3 text-xl font-semibold text-text-primary">{title}</h2>
        {children}
    </section>
)

const Hero = () => (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
        <Polaroid caption="Nepal 2026" className="enter-lead ml-1 flex-none -rotate-3 sm:order-last">
            {/* Already sized and compressed. Optimizing it again made it blurry. */}
            <Image src="/home/thosam-nepal.webp" alt={FULL_NAME} width={640} height={640} priority unoptimized className="size-36" />
        </Polaroid>
        <div>
            <h1 className="enter-lead text-4xl font-bold leading-tight tracking-tight text-text-primary sm:-mt-2 sm:text-5xl sm:leading-tight">
                Hi, I&apos;m Thösam{' '}
                <span className="whitespace-nowrap text-base font-normal tracking-normal text-text-secondary sm:text-lg">(@tho_norlha)</span>
            </h1>
            <p className="enter-support pt-3 text-lg leading-relaxed">{TAGLINE}</p>
            <SocialLinks className="enter-last pt-2" />
        </div>
    </header>
)

// No prefetch: preloading the Tibetan post would also download its 110 images.
const AboutLink = ({ href, children }: { href: string; children: ReactNode }) => (
    <Link href={href} prefetch={false} className="font-semibold text-text-primary underline decoration-1 underline-offset-4 hover:text-accent">{children}</Link>
)

const About = () => (
    <Section title="About">
        <p className="hyphens-auto pt-5 leading-relaxed sm:text-justify">
            I&apos;m a computer science master&apos;s student at <AboutLink href="https://ethz.ch/en.html">ETH Zurich</AboutLink>,
            focused on machine learning, large language models and computer vision. Most recently, I was a software engineer
            at <AboutLink href="https://www.amperecloud.com">Amperecloud</AboutLink> in Berlin, building microservices to
            accelerate the transition to renewable energies. Before that, I researched ethical reasoning and alignment in
            large language models at ETH&apos;s <AboutLink href="https://spcl.ethz.ch">SPCL</AboutLink> lab, and built Java
            Spring Boot microservices at <AboutLink href="https://www.adnovum.com">Adnovum</AboutLink> in Zurich. As
            an <AboutLink href="https://www.epfl.ch/en/">EPFL</AboutLink> alumnus, I want to use my technical skills to make a
            positive contribution to society. Outside of work, I study Buddhist philosophy and write about what I learn,
            from <AboutLink href="/blog/learning-how-to-read-tibetan">reading Tibetan</AboutLink> to
            a <AboutLink href="/blog/summer-2024">summer in India</AboutLink>. Based in Zurich, Switzerland 🇨🇭.
            Have an idea, a project or a role in mind? <AboutLink href={EMAIL_LINK}>Write to me</AboutLink>.
        </p>
    </Section>
)

const WorkExperience = () => (
    <Section title="Work Experience">
        {worksList.map(({ company, role, dates, logo, description }) => (
            <ExpandableRow key={company + role} logo={logo} title={company} subtitle={role} dates={dates}>
                <p>{description}</p>
            </ExpandableRow>
        ))}
    </Section>
)

const Education = () => (
    <Section title="Education">
        {schoolsList.map(({ name, degree, dates, url, logo, courses }) => (
            <ExpandableRow key={name} logo={logo} title={name} subtitle={`${degree} · ${courses.length} courses`} dates={dates}>
                <div className="space-y-5">
                    {COURSE_TOPICS.map((topic) => ({ topic, list: courses.filter((course) => courseTopic(course) === topic) }))
                        .filter(({ list }) => list.length > 0)
                        .map(({ topic, list }) => (
                            <div key={topic}>
                                <h4 className="mb-2 text-sm font-semibold text-text-primary">{topic}</h4>
                                <ul className="flex flex-wrap gap-2">
                                    {list.map(({ code, name }) => <li key={code} className="rounded-md bg-bg-highlight px-2.5 py-1 text-xs font-normal">{name}</li>)}
                                </ul>
                            </div>
                        ))}
                    <ArrowLink href={url}>{`Visit ${name}`}</ArrowLink>
                </div>
            </ExpandableRow>
        ))}
        <ExpandableRow logo="/portfolio/logos/buddha-eyes.webp" {...BUDDHIST_STUDIES} dates="2024, 2025">
            <div className="space-y-5">
                {summerPrograms.map(({ school, place, dates, description }) => (
                    <div key={school}>
                        <h4 className="text-sm font-semibold text-text-primary">{school}</h4>
                        <p className="text-sm">{place} · {dates}</p>
                        <p className="pt-1">{description}</p>
                    </div>
                ))}
                <ArrowLink href="/blog/summer-2024">Read blog post</ArrowLink>
            </div>
        </ExpandableRow>
    </Section>
)

const Volunteering = () => (
    <Section title="Volunteering">
        {volunteeringList.map(({ company, role, dates, logo, description, url }) => (
            <ExpandableRow key={company + role} logo={logo} title={company} subtitle={role} dates={dates}>
                <div className="space-y-5">
                    <p>{description}</p>
                    <ArrowLink href={url}>{`Visit ${company}`}</ArrowLink>
                </div>
            </ExpandableRow>
        ))}
    </Section>
)

const Projects = ({ title, projects }: { title: string; projects: IProject[] }) => (
    <Section title={title}>
        {projects.map((project) => <ProjectCard project={project} key={project.title} />)}
    </Section>
)
