import { About } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const capitalizeFirstLetter = (word: string) => word[0].toUpperCase() + word.slice(1);

const languageEntry = ({ language, level }: { language: string; level: string }) => `\\textbf{${capitalizeFirstLetter(language)}}: ${capitalizeFirstLetter(level)}%`;

const languageSeparator = () => `\n\\hspace{\\mediumspace}$\\sim$\\hspace{\\mediumspace}\n`;

export default (about: About, T: Translator) => `${sectionTitle(T.languages)}

  {\\centering
    ${about.languages.map(language => languageEntry(language)).join(languageSeparator())}
    \\par
  }`;
