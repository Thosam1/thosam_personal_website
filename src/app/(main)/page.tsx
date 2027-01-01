import {EMAIL_LINK, FULL_NAME, GITHUB_LINK, INSTAGRAM_LINK, LINKEDIN_LINK, YOUTUBE_LINK} from '@/constants'
import Link from 'next/link'
import Image from 'next/image'
import CustomLink from "@/components/markdown/CustomLink";
import { TransitionLink } from "@/components/PageTransition";

// https://github.com/stevenvachon/broken-link-checker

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
            url: process.env.WEBSITE_URL,
            image: `${process.env.WEBSITE_URL}/home/graduation_pic.webp`,
            sameAs: [GITHUB_LINK, LINKEDIN_LINK, YOUTUBE_LINK, INSTAGRAM_LINK, 'https://thosam1.substack.com'],
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'EPFL', url: 'https://www.epfl.ch' },
            affiliation: { '@type': 'CollegeOrUniversity', name: 'ETH Zurich', url: 'https://ethz.ch' },
        },
    ],
}

const Home = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}} />
        <Hero/>
    </>
)
export default Home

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
                                I am an engineer and content creator living in Switzerland.
                            </p>
                            <p>
                                On this website, you can find useful resources on topics like : coding, study, life,
                                guitar,
                                books, ... Feel free to check out my <CustomLink href="/blog">blog</CustomLink> if you
                                like
                                reading, otherwise you can check some of the <CustomLink
                                href="/portfolio">projects</CustomLink> I
                                have been working on !
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-center md:justify-start pb-10 md:pb-0">
                        <TransitionLink href="/portfolio" style={{marginRight: '16px'}}>
                            <button type="button"
                                    className="py-2 px-2 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-border-default bg-bg-elevated text-text-secondary shadow-xs hover:bg-bg-highlight disabled:opacity-50 disabled:pointer-events-none">
                                My Portfolio
                            </button>
                        </TransitionLink>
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
                        style={{ width: 'auto', maxHeight: '35rem'}}
                        priority={true}
                    />
                    <p className='py-3 font-light text-sm text-text-secondary'>Thösam Norlha-Tsang 2024</p>
                </div>
            </div>
        </div>
    </div>
)