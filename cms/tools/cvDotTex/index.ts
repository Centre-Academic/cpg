import { CalendarIcon } from '@sanity/icons/Calendar';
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
                code: 'en',
                region: 'GB',
                name: 'english',
                i18n: i18n['en'],
            },
            {
                code: 'ca',
                name: 'catalan',
                i18n: i18n['ca'],
            },
        ],
        queries,
        generateLatex,
    }
};
