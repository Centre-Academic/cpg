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
    InternationalizedArrayBlockValue,
} from '../../sanity.types';

export type CAbout = Omit<About, 'presentation'> & {
    presentation: InternationalizedArrayBlockValue['value'][];
}

export type CvSections = {
    about: Omit<About, 'presentation'> & {
        presentation: InternationalizedArrayBlockValue['value'][];
    };
    education: Education[];
    publications: Publication[];
    conferences: Conference[];
    talks: Talk[];
    recognitions: Recognition[];
    contributions: Contribution[];
    teachingExperience: Teaching[];
    experience: Experience[];
}

export type LanguageConfig = {
    id: string;
    code: string;
    name: string;
    i18n: Translator;
}

export type Translator = Record<string, string>
