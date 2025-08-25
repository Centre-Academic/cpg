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

export type ApplyEmail = {
    address: string;
    consent: boolean;
    error?: boolean;
}

export type ContactEmail = {
    address: string;
    subject: string;
    body: string;
    consent: boolean;
    error?: boolean;
}

export type StaticText = PortableTextBlock[];
