import sectionTitle from '../helpers/sectionTitle';
import { Translator, CAbout } from '../../types';

export default (about: CAbout, T: Translator) => `${sectionTitle(T.researchInterests)}

    ${about.researchInterests}
    \\vspace{\\smallspace}`;
