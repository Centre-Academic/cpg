import type { About } from '../../../../sanity.types';
import type { Translator } from '../../types';

import sectionTitle from '../helpers/sectionTitle';
import portableTextToLatex from '../helpers/portableTextToLatex';

export default (about: About, T: Translator) => about.presentation && `${sectionTitle(T.aboutMe)}
  
  {\\setlength{\\parindent}{12pt}
    ${portableTextToLatex(about.presentation)}
  }
  \\vspace{\\smallspace}`;
