import type { PortableTextBlock } from '@portabletext/types';

export type NameVariants = {
    first: string;
    last: string;
    full: string;
    doctor: string;
    doctorReverse: string;
};

export type AboutPersonal = {
    name: string;
    surname: string;
    presentation: PortableTextBlock;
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
    abstract: PortableTextBlock;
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
    description: PortableTextBlock;
    url: string;
    plainText?: string;
};

export type Talk = {
    title: string;
    location: string;
    event?: string;
    organization?: string;
    start: string;
    end: string;
    plainText?: string;
};
