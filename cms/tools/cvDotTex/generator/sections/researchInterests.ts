import sectionTitle from '../helpers/sectionTitle';
import { About } from '../../../../sanity.types';
import { Translator } from '../../types';

export default (about: About, T: Translator) => `${sectionTitle(T.researchInterests)}

    ${about.researchInterests}
    \\vspace{\\smallspace}`;
