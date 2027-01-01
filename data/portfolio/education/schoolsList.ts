import { ICourse } from './interfaces';
import BA1List from './BA1List';
import BA2List from './BA2List';
import BA3List from './BA3List';
import BA4List from './BA4List';
import BA5List from './BA5List';
import BA6List from './BA6List';
import MA1List from './MA1List';
import MA3List from './MA3List';
import MA4List from './MA4List';
import MA5List from './MA5List';
import MA6List from './MA6List';
import MA7List from './MA7List';

export interface ISchool {
    name: string;
    degree: string;
    dates: string;
    url: string;
    logo: string;
    courses: ICourse[];
}

export const schoolsList: ISchool[] = [
    {
        name: 'ETH Zurich',
        degree: 'Master of Computer Science',
        dates: '2023 – 2027',
        url: 'https://ethz.ch/en.html',
        logo: '/portfolio/logos/eth.png',
        // MA1 is autumn 2023. No courses in MA2, spring 2024, because of the internship at Adnovum.
        courses: [...MA1List(), ...MA3List(), ...MA4List(), ...MA5List(), ...MA6List(), ...MA7List()],
    },
    {
        name: 'EPFL',
        degree: 'Bachelor of Computer Science',
        dates: '2020 – 2023',
        url: 'https://www.epfl.ch/en/',
        logo: '/portfolio/logos/epfl-logo.png',
        courses: [...BA1List(), ...BA2List(), ...BA3List(), ...BA4List(), ...BA5List(), ...BA6List()],
    },
];

export const summerPrograms = [
    {
        school: 'School Of Snow Lion Tibetan Studies',
        place: 'Gyumed Monastery, India',
        dates: 'Jul 2025 – Aug 2025',
        description: 'One-month intensive study of Buddhist philosophy, logic, debate, and meditation at Gyumed Monastery, India.',
    },
    {
        school: 'College For Higher Tibetan Studies, Sarah',
        place: 'Dharamsala, India',
        dates: 'Aug 2024 – Sep 2024',
        description: 'Summer program focused on Tibetan language, grammar, Buddhist science of mind and philosophy.',
    },
];

export const COURSE_TOPICS = ['AI and data', 'Computer science', 'Math and science', 'Business and society'] as const;

// The course type is the department code, which says nothing about AI, so those are matched by name.
const AI_COURSE = /machine learning|artificial intell|language models|perception|intelligence lab|data science|big data|bandit|internet analytics|SPCL/i;

export function courseTopic({ name, type }: ICourse): typeof COURSE_TOPICS[number] {
    if (AI_COURSE.test(name)) return 'AI and data';
    if (['MGT', 'HUM'].includes(type)) return 'Business and society';
    if (['MATH', 'PHYS', 'CH', 'BIO'].includes(type)) return 'Math and science';
    return 'Computer science';
}
