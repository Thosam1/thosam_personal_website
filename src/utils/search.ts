import { getAllPostsMetadata } from '@/utils/blog/utils'
import { SKILLS } from '@/components/Skills'
import { FULL_NAME } from '@/constants'
import { anchor, rowAnchor } from '@/utils/slugify'
import { schoolsList, summerPrograms } from '../../data/portfolio/education/schoolsList'
import researchProjectsList from '../../data/portfolio/projects/researchProjectsList'
import softwareProjectsList from '../../data/portfolio/projects/softwareProjectsList'
import volunteeringList from '../../data/portfolio/volunteeringList'
import worksList from '../../data/portfolio/worksList'

export interface ISearchItem {
    title: string
    type: string
    href: string
    /** Also found by these words, but not shown. */
    words: string
}

export const BUDDHIST_STUDIES = { title: 'Buddhist philosophy and Tibetan studies', subtitle: 'Two summers in India' }

const SECTIONS: Record<string, string> = {
    'About': FULL_NAME,
    'Latest videos': 'YouTube',
    'Work Experience': '',
    'Education': '',
    'Volunteering': '',
    'Skills': SKILLS.map(({ name }) => name).join(' '),
    'Research & AI/ML Experience': 'projects',
    'Software Engineering Experience': 'projects',
}

export function getSearchItems(): ISearchItem[] {
    const row = (type: string, title: string, subtitle: string, words: string) => ({ title, type, href: `/#${rowAnchor(title, subtitle)}`, words: `${subtitle} ${words}` })

    return [
        ...getAllPostsMetadata()
            .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))
            .map(({ title, slug, summary, tags }) => ({ title, type: 'Post', href: `/blog/${slug}`, words: [summary, ...(tags ?? [])].join(' ') })),
        ...[...researchProjectsList(), ...softwareProjectsList()].map(({ title, tags }) => ({ title, type: 'Project', href: `/#${anchor(title)}`, words: tags.join(' ') })),
        ...worksList.map(({ company, role, description }) => row('Work', company, role, description)),
        ...schoolsList.map(({ name, degree, courses }) => row('Education', name, degree, courses.map((course) => course.name).join(' '))),
        row('Education', BUDDHIST_STUDIES.title, BUDDHIST_STUDIES.subtitle, summerPrograms.map(({ school, place }) => `${school} ${place}`).join(' ')),
        ...volunteeringList.map(({ company, role, description }) => row('Volunteering', company, role, description)),
        ...Object.entries(SECTIONS).map(([title, words]) => ({ title, type: 'Section', href: `/#${anchor(title)}`, words })),
    ]
}
