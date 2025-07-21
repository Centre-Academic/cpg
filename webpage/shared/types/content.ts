import type { PortableTextBlock } from '@portabletext/types';

export type About = {
    overview: PortableTextBlock[];
};

export type Social = {
    github: string;
    orcid: string;
    scholar: string;
    twitter: string;
};

export type Contact = Social & {
    email: {
        username: string;
        server: string;
        domain: string;
    };
};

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
    language: string;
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

export type Thesis = {
    title: string;
    abstract: PortableTextBlock[];
    studentProfile?: string;
    supervisors: string[];
    defenseDate?: string;
    type: ('phd' | 'msc' | 'bsc')[];
    university?: string;
    links?: {
        source: string;
        url: string;
    }[];
    plainText?: string;
};

export type SupervisedThesis = Thesis & {
    type: 'phd' | 'msc' | 'bsc';
};

export type ThesisOffer = Thesis;

type Semester = Course[];

type Semesters = {
    1?: Semester,
    2?: Semester,
};

type AcademicYear = [number, Semesters];

export type AcademicYears = AcademicYear[];



export type EmailState = {
    address: string;
    subject: string;
    body: string;
    error?: boolean;
};
