import type { Translator, PersonalInformationAndAbout } from '../../types';

import sectionTitle from '../helpers/sectionTitle';
import portableTextToLatex from '../helpers/portableTextToLatex';

export default (about: PersonalInformationAndAbout, T: Translator) => about.presentation && `${sectionTitle(T.aboutMe)}
  
{
\\setlength{\\parindent}{12pt}
${portableTextToLatex(about.presentation)}
}
\\vspace{\\smallspace}`;
