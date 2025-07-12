import sectionTitle from '../helpers/sectionTitle';
import { Translator, CAbout } from '../../types';
import capitalize from '../helpers/capitalize';

export default (about: CAbout, T: Translator) => `${sectionTitle(T.researchInterests)}

${capitalize(about.researchInterests.join(', '))}.
\\vspace{\\smallspace}`;
