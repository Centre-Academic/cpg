import type {
    About,
    Education,
    Publication,
    Talk,
    Recognition,
    TechnicalContribution,
    Teaching,
    Experience,
    SupervisedThesis,
} from '../../sanity.types';

import type { PortableTextBlock } from '@portabletext/types';

export type CAbout = Omit<About, 'presentation'> & {
    presentation: PortableTextBlock[];
}

export type CTechnicalContribution = Omit<TechnicalContribution, 'description'> & {
    description: PortableTextBlock[];
}

export type CvSections = {
    about: CAbout;
    education: Education[];
    publications: Publication[];
    contributedTalks: Talk[];
    invitedTalks: Talk[];
    technicalContributions: CTechnicalContribution[];
    supervisedTheses: SupervisedThesis[];
    teachingExperience: Teaching[];
    recognitions: Recognition[];
    experience: Experience[];
}

export type LanguageConfig = {
    code: string;
    region?: string;
    name: string;
    i18n: Translator;
}

export type Translator = Record<string, string>
