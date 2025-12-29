import type {
    About,
    PersonalInformation,
    Education,
    Publication,
    Talk,
    Recognition,
    TechnicalContribution,
    Teaching,
    Experience,
    Thesis,
} from '../../sanity.types';

import type { PortableTextBlock } from '@portabletext/types';

type Internal = '_id' | '_type' | '_createdAt' | '_updatedAt' | '_rev';

export type PersonalInformationAndAbout = Omit<PersonalInformation, Internal | 'emails'> & Omit<About, Internal | 'presentation'> & {
    presentation: PortableTextBlock[];
    email: string;
}

export type CTechnicalContribution = Omit<TechnicalContribution, Internal | 'description'> & {
    description: PortableTextBlock[];
}

export type CThesis = Omit<Thesis, Internal | 'defense' | 'degrees' | 'supervisors'> & {
    defenseDate: string;
    degree: string;
    supervisors: string[];
}

export type CEducation = Omit<Education, Internal | 'advisors'> & {
    advisors: string[],
}

export type CPublication = Omit<Publication, Internal | 'authors'> & {
    authors: string[],
}

export type CvSections = {
    about: PersonalInformationAndAbout;
    education: CEducation[];
    publications: CPublication[];
    contributedTalks: Talk[];
    invitedTalks: Talk[];
    technicalContributions: CTechnicalContribution[];
    theses: CThesis[];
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
