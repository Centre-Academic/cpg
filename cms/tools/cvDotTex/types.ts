import type {
    About,
    Education,
    Publication,
    Dissemination,
    Recognition,
    Contribution,
    Teaching,
    Experience,
} from '../../sanity.types';

import type { PortableTextBlock } from '@portabletext/types';

export type CAbout = Omit<About, 'presentation'> & {
    presentation: PortableTextBlock[];
}

export type CContribution = Omit<Contribution, 'description'> & {
    description: PortableTextBlock[];
}

export type CvSections = {
    about: CAbout;
    education: Education[];
    publications: Publication[];
    contributedTalks: Dissemination[];
    invitedTalks: Dissemination[];
    recognitions: Recognition[];
    contributions: CContribution[];
    teachingExperience: Teaching[];
    experience: Experience[];
}

export type LanguageConfig = {
    code: string;
    region?: string;
    name: string;
    i18n: Translator;
}

export type Translator = Record<string, string>
