import type { Translator, CAbout } from '../../types';

import sectionTitle from '../helpers/sectionTitle';
import portableTextToLatex from '../helpers/portableTextToLatex';

export default (about: CAbout, T: Translator) => about.presentation && `${sectionTitle(T.aboutMe)}
  
  {\\setlength{\\parindent}{12pt}
    ${portableTextToLatex(about.presentation)}
  }
  \\vspace{\\smallspace}`;
