import { CourseType, ICourse } from './interfaces';

export default function MA7List(): ICourse[] {
    return [
        {
            name: "Reliable and Trustworthy Artificial Intelligence",
            code: "263-2400-00",
            link: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=203746&semkez=2026W&ansicht=LEHRVERANSTALTUNGEN&lang=en",
            credits: 6,
            type: CourseType.CS,
        },
        {
            name: "Technology Investing",
            code: "263-5053-00",
            link: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=203744&semkez=2026W&ansicht=LEHRVERANSTALTUNGEN&lang=en",
            credits: 3,
            type: CourseType.MGT,
        },
    ];
}
