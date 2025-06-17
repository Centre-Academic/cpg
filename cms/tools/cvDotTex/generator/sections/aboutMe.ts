import type { About, InternationalizedArrayBlockValue } from '../../../../sanity.types';
import type { Translator } from '../../types';

import sectionTitle from '../helpers/sectionTitle';
import portableTextToLatex from '../helpers/portableTextToLatex';

type AboutMod = Omit<About, 'presentation'> & {
    presentation: InternationalizedArrayBlockValue['value'][];
}

export default (about: AboutMod, T: Translator) => about.presentation && `${sectionTitle(T.aboutMe)}
  
  {\\setlength{\\parindent}{12pt}
    ${portableTextToLatex(about.presentation)}
  }
  \\vspace{\\smallspace}`;
