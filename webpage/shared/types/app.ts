import type { PortableTextBlock } from '@portabletext/types';

export type Tenant = 'root' | 'about';

export type Section = 'publications' | 'technicalContributions' | 'scientificDissemination' | 'supervisedTheses' | 'thesisOffer' | 'teaching' | undefined;

export type NameVariants = {
    firstName: string;
    lastName: string;
    fullName: string;
    doctorName: string;
    doctorReverseName: string;
};

export type ObfuscatedEmail = {
    username: string;
    server: string;
    domain: string;
}

export type EmailFields = {
    address: string;
    subject: string;
    title: string;
    body: string;
    consent: boolean;
};

export type EmailState = {
    fields: EmailFields,
    error?: boolean;
    reset: () => void;
}

export type StaticText = PortableTextBlock[];
