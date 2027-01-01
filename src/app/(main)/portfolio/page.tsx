import {Wrapper} from '@/components/Wrapper';
import softwareProjectsList from '../../../../data/portfolio/projects/softwareProjectsList';
import researchProjectsList from '../../../../data/portfolio/projects/researchProjectsList';
import Link from 'next/link';
import Image from 'next/image'
import {EMAIL_LINK, FULL_NAME} from '@/constants';
import type {Metadata} from 'next';
import ProjectCard from '@/components/ProjectCard';
import BA1List from '../../../../data/portfolio/education/BA1List';
import CourseCard from '@/components/CourseCard';
import BA2List from '../../../../data/portfolio/education/BA2List';
import BA3List from '../../../../data/portfolio/education/BA3List';
import BA4List from '../../../../data/portfolio/education/BA4List';
import BA5List from '../../../../data/portfolio/education/BA5List';
import BA6List from '../../../../data/portfolio/education/BA6List';
import MA1List from '../../../../data/portfolio/education/MA1List';
import MA2List from "../../../../data/portfolio/education/MA2List";
import MA3List from "../../../../data/portfolio/education/MA3List";
import MA4List from "../../../../data/portfolio/education/MA4List";
import {amperecloud, adnovumInternship, privateTutor} from "../../../../data/portfolio/worksList";
import WorkCard from "@/components/WorkCard";

const title = 'Portfolio | Thösam Norlha-Tsang'
const description = 'Hello there 👋, this is my portfolio where you can learn more about my work'
const url = `${process.env.WEBSITE_URL}/portfolio`;
export const metadata: Metadata = {
    title,
    description,
    verification: {google: process.env.GOOGLE_SEO_CODE},
    alternates: {
        canonical: url,
    },
    openGraph: {
        type: 'website',
        locale: 'en_IE',
        url,
        siteName: FULL_NAME,
        title,
        description,
        images: [`${process.env.WEBSITE_URL}/website_thumbnail.png`]
    },
    twitter: {
        title,
        description,
        card: 'summary_large_image', // summary_large_image
        images: [`${process.env.WEBSITE_URL}/website_thumbnail.png`]
    },
}

export default function Portfolio() {
    return (
        <>
            <Hero/>
            <WorkExperience />
            <ResearchProjects />
            <SoftwareProjects />
            <Education/>
        </>
    )
}

const Hero = () => (
    <div className="min-h-screen-md flex items-center justify-center px-8 pt-36 pb-8 lg:py-8">
        <div className="max-w-300 lg:px-8 mx-auto">
            <div className="items-center md:grid md:grid-cols-2 md:gap-12 xl:gap-32">
                <div className="space-y-6 sm:space-y-8">
                    <div className="space-y-6">
                        <h1 className="font-bold text-3xl lg:text-4xl text-text-primary">
                            Hi everyone 👋, I&apos;m Thösam
                        </h1>

                        <div className="font-light leading-loose space-y-6">
                            <p>
                                I am a computer science student at ETH Zurich with a profound enthusiasm for science and
                                new technologies. My goal is to leverage my technical skills to make a significant, positive
                                contribution to society. I believe our happiness depends on the well-being of those
                                around us, guiding my life&apos;s goals beyond personal desires.
                            </p>

                            <p>
                                I am always open to new opportunities and eager to connect with like-minded
                                individuals.
                                Let&apos;s collaborate and make the world a better place, one step at a time!
                            </p>
                        </div>

                    </div>

                    <div className="flex justify-center md:justify-start pb-10 md:pb-0">
                        <Link href={EMAIL_LINK} style={{marginRight: '16px'}}>
                            <button type="button"
                                    className="py-2 px-2 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-border-default bg-bg-elevated text-text-secondary shadow-xs hover:bg-bg-highlight disabled:opacity-50 disabled:pointer-events-none">
                                Request CV
                            </button>
                        </Link>
                        <Link href={EMAIL_LINK}>
                            <button type="button"
                                    className="py-2 px-2 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-border-default bg-bg-elevated text-text-secondary shadow-xs hover:bg-bg-highlight disabled:opacity-50 disabled:pointer-events-none">
                                Contact me
                            </button>
                        </Link>
                    </div>
                </div>

                <div className="flex items-center md:items-end flex-col">
                    <Image
                        src="/home/graduation_pic.webp"
                        alt="EPFL Bachelor graduation"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="shadow-lg"
                        style={{width: 'auto', maxHeight: '35rem'}}
                        priority={true}
                    />
                    <p className="py-3 font-light text-sm text-text-secondary">Thösam Norlha-Tsang 2024</p>
                </div>
            </div>
        </div>
    </div>
)

const WorkExperience = () => (
    <Wrapper>
        <h2 className="font-semibold text-2xl py-6 md:text-center md:text-4xl md:py-16 text-text-primary">
            Work Experience
        </h2>
        <div className="flex justify-center">
            <div className="grid grid-cols-1 gap-16 lg:w-1/2">
                <WorkCard work={amperecloud()} key={amperecloud().title}/>
                <WorkCard work={adnovumInternship()} key={adnovumInternship().title}/>
                <WorkCard work={privateTutor()} key={privateTutor().title}/>
            </div>
        </div>
    </Wrapper>
)

const ResearchProjects = () => (
    <Wrapper>
        <h2 className="font-semibold text-2xl py-6 md:text-center md:text-4xl md:py-16 text-text-primary">
            Research & AI/ML Experience
        </h2>
        <div className="flex justify-center">
            <div className="grid grid-cols-1 gap-16 lg:w-1/2">
                {
                    researchProjectsList().map((item) =>
                        <ProjectCard project={item} key={item.title}/>
                    )
                }
            </div>
        </div>
    </Wrapper>
)

const SoftwareProjects = () => (
    <Wrapper>
        <h2 className="font-semibold text-2xl py-6 md:text-center md:text-4xl md:py-16 text-text-primary">
            Software Engineering Experience
        </h2>
        <div className="flex justify-center">
            <div className="grid grid-cols-1 gap-16 lg:w-1/2">
                {
                    softwareProjectsList().map((item) =>
                        <ProjectCard project={item} key={item.title}/>
                    )
                }
            </div>
        </div>
    </Wrapper>
)

const Education = () => (
    <Wrapper>
        <div className="md:text-center">
            <h2 className="font-semibold text-4xl py-4 text-text-primary">
                Education
            </h2>
            <h3 className="font-semibold text-2xl py-4 text-text-primary">
                EPFL - Bachelor of Computer Science
            </h3>
            <h4 className="font-semibold text-xl py-6 text-text-primary">
                EPFL - Year 1 - Semester 1
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {BA1List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                EPFL - Year 1 - Semester 2
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {BA2List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                EPFL - Year 2 - Semester 3
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {BA3List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                EPFL - Year 2 - Semester 4
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {BA4List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                EPFL - Year 3 - Semester 5
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {BA5List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                EPFL - Year 3 - Semester 6
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {BA6List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h3 className="font-semibold text-2xl py-4 pt-12 text-text-primary">
                ETHZ - Master of Computer Science
            </h3>
            <h4 className="font-semibold text-xl py-6 text-text-primary">
                ETHZ - Year 1 - Semester 1
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {MA1List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                ETHZ - Year 2 - Semester 2
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {MA2List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                ETHZ - Year 2 - Semester 3
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {MA3List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>

            <h4 className="font-semibold text-xl py-6 text-text-primary">
                ETHZ - Year 3 - Semester 4
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-left pb-12">
                {MA4List().map((course, index) => <CourseCard course={course} key={course.code} index={index}/>)}
            </div>
        </div>
    </Wrapper>
)
