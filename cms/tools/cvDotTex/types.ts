import type {
    About,
    Education,
    Publication,
    Conference,
    Talk,
    Recognition,
    Contribution,
    Teaching,
    Experience,
} from '../../sanity.types';

export interface CvSections {
    about: About;
    education: Education[];
    publications: {
        journals: Publication[];
        conferencesAndProceedings: Publication[];
    };
    conferences: Conference[];
    talks: Talk[];
    recognitions: Recognition[];
    contributions: Contribution[];
    teachingExperience: Teaching[];
    experience: Experience[];
}

export interface Translator {
    aboutMe: string;
    education: string;
    present: string;
    thesis: string;
    advisor: string;
    advisors: string;
    program: string;
    department: string;
    university: string;
    and: string;
    publications: string;
    journals: string;
    conferencesAndProceedings: string;
    conferencesAndWorkshops: string;
    talks: string;
    grantsHonoursAndAwards: string;
    technicalContributions: string;
    teachingExperience: string;
    researchInterests: string;
    experience: string;
    languages: string;
}
