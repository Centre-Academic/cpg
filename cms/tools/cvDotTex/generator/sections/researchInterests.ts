import sectionTitle from '../helpers/sectionTitle';
import { Translator, PersonalInformationAndAbout } from '../../types';
import capitalize from '../helpers/capitalize';

export default (about: PersonalInformationAndAbout, T: Translator) => `${sectionTitle(T.researchInterests)}

${capitalize(about.researchInterests.join(', '))}.
\\vspace{\\smallspace}`;
