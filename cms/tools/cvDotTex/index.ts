import { CalendarIcon } from '@sanity/icons';
import CvDotTex from '../../components/CvDotTex';
import queries from './queries';
import generateLatex from './generator';

export const cvDotTex = {
    title: 'cv.tex',
    name: 'cv-dot-tex',
    icon: CalendarIcon,
    component: CvDotTex,
    options: {
        languages: [
            {
                id: 'en',
                code: 'en-GB',
                name: 'english',
                i18n: {
                    aboutMe: 'About me',
                    education: 'Education',
                    present: 'present',
                    thesis: 'Thesis',
                    advisor: 'Advisor',
                    advisors: 'Advisors',
                    program: 'Program',
                    department: 'Department',
                    university: 'University',
                    and: 'and',
                    publications: 'Publications',
                    journals: 'Journals',
                    conferencesAndProceedings: 'Conferences and Proceedings',
                    conferencesAndWorkshops: 'Conferences and workshops',
                    talks: 'Invited talks',
                    grantsHonoursAndAwards: 'Grants, honours and awards',
                    technicalContributions: 'Technical contributions',
                    teachingExperience: 'Teaching experience',
                    researchInterests: 'Research interests',
                    experience: 'Experience',
                    languages: 'Languages',
                },
            },
            {
                id: 'ca',
                code: 'ca-ES',
                name: 'català',
                i18n: {
                    aboutMe: 'Sobre mi',
                    education: 'Educació',
                    present: 'present',
                    thesis: 'Tesi',
                    advisor: 'Director',
                    advisors: 'Directors',
                    program: 'Programa',
                    department: 'Departament',
                    university: 'Universitat',
                    and: 'i',
                    publications: 'Publicacions',
                    journals: 'Revistes',
                    conferencesAndProceedings: 'Conferències i actes',
                    conferencesAndWorkshops: 'Conferències i tallers',
                    talks: 'Ponències',
                    grantsHonoursAndAwards: 'Beques, honors i premis',
                    technicalContributions: 'Contribucions tècniques',
                    teachingExperience: 'Experiència docent',
                    researchInterests: 'Camps de recerca',
                    experience: 'Experiència',
                    languages: 'Idiomes',
                },
            },
        ],
        queries,
        generateLatex,
    }
};
