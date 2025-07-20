
export type Tenant = 'root' | 'about';

export type Section = 'publications' | 'technicalContributions' | 'scientificDissemination' | 'supervisedTheses' | 'thesisOffer' | 'teaching' | undefined;

export type NameVariants = {
    firstName: string;
    lastName: string;
    fullName: string;
    doctorName: string;
    doctorReverseName: string;
};
