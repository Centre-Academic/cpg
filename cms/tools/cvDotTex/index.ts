import { CalendarIcon } from '@sanity/icons';
import CvDotTex from '../../components/CvDotTex';
import queries from './queries';
import generateLatex from './generator';
import i18n from './i18n';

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
                i18n: i18n['en-GB'],
            },
            {
                id: 'ca',
                code: 'ca-ES',
                name: 'català',
                i18n: i18n['ca-ES'],
            },
        ],
        queries,
        generateLatex,
    }
};
