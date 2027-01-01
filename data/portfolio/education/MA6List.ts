import { CourseType, ICourse } from './interfaces';

export default function MA6List(): ICourse[] {
    return [
        {
            name: "Advanced Systems Lab",
            code: "263-0007-00",
            link: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=199826&semkez=2026S&ansicht=LEHRVERANSTALTUNGEN&lang=en",
            credits: 8,
            type: CourseType.CS,
        },
    ];
}
