import type { PortableTextBlock } from '@portabletext/types';

export type Tenant = 'root' | 'about';

export type Section = 'home' | 'publications' | 'technicalContributions' | 'scientificDissemination' | 'supervisedTheses' | 'teaching';

export type NameVariants = {
    firstName: string;
    lastName: string;
    fullName: string;
    doctorName: string;
    doctorReverseName: string;
};

export type AboutPersonal = {
    name: string;
    surname: string;
    presentation: PortableTextBlock[];
};

export type AboutSocial = {
    github: string;
    orcid: string;
    scholar: string;
    twitter: string;
};

export type AboutContact = AboutSocial & {
    email: {
        username: string;
        server: string;
        domain: string;
    };
};

export type About = AboutPersonal & AboutContact;

export type Publication = {
    title: string;
    abstract: PortableTextBlock[];
    authors: string[];
    date: string;
    type: string;
    links: {
        source: string;
        url: string;
    }[];
    plainText?: string;
};

export type TechnicalContribution = {
    title: string;
    description: PortableTextBlock[];
    url: string;
    plainText?: string;
};

export type Talk = {
    title: string;
    location: string;
    date: string;
    event?: string;
    organiser?: string;
    url?: string;
    plainText?: string;
};

export type Course = {
    academicYear: number;
    semester: 1 | 2;
    subject: string;
    programme: string;
    school: string;
    description?: PortableTextBlock[];
    plainText?: string;
};

export type SupervisedThesis = {
    title: string;
    abstract: PortableTextBlock[];
    student: string;
    supervisors: string[];
    cosupervisors?: string[];
    allSupervisrosWithoutMe: string[];
    defenseDate: string;
    type: 'phd'| 'msc'| 'bsc';
    university: string;
    links?: {
        source: string;
        url: string;
    }[];
    plainText?: string;
};



type Semester = Course[];

type Semesters = {
    1?: Semester,
    2?: Semester,
};

type AcademicYear = [number, Semesters];

export type AcademicYears = AcademicYear[];
