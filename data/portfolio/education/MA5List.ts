import { CourseType, ICourse } from './interfaces';

export default function MA5List(): ICourse[] {
    return [
        {
            name: "Algorithms Lab",
            code: "263-0006-00",
            link: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=172035&semkez=2023W&ansicht=LEHRVERANSTALTUNGEN&lang=en",
            credits: 8,
            type: CourseType.CS,
        },
        {
            name: "Advanced Machine Learning",
            code: "252-0535-00",
            link: "https://www.vorlesungen.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?semkez=2024W&ansicht=KATALOGDATEN&lerneinheitId=181977&lang=en",
            credits: 10,
            type: CourseType.CS,
        },
        {
            name: "Master Semester Project: SPCL",
            code: "260-0100-00",
            link: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=192744&semkez=2025W&ansicht=LEHRVERANSTALTUNGEN&lang=en",
            credits: 12,
            type: CourseType.CS,
        },
        {
            name: "Advanced Topics in Machine Learning",
            code: "252-5051-00",
            link: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=193628&semkez=2025W&ansicht=LEHRVERANSTALTUNGEN&lang=en",
            credits: 2,
            type: CourseType.CS,
        },
    ];
}
