import type { PortableTextBlock } from '@portabletext/types';

export type AboutPersonal = {
    name: string;
    surname: string;
    presentation: PortableTextBlock;
}

export type AboutSocial = {
    github: string;
    orcid: string;
    scholar: string;
    twitter: string;
}

export type AboutContact = AboutSocial & {
    email: {
        username: string;
        server: string;
        domain: string;
    };
}

export type About = AboutPersonal & AboutContact;
