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

export interface LanguageConfig {
    id: string;
    code: string;
    name: string;
    i18n: Translator;
}

export interface Translator {
    [key: string]: string;
}
