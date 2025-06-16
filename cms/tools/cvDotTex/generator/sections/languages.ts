import { About } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const capitalizeFirstLetter = (word: string) => word[0].toUpperCase() + word.slice(1);

const languageEntry = (
    { language, level }: { language: string; level: string },
    T: Translator,
) => `\\textbf{${capitalizeFirstLetter(T[language])}}: ${capitalizeFirstLetter(T[level])}%`;

const languageSeparator = () => `\n\\hspace{\\mediumspace}$\\sim$\\hspace{\\mediumspace}\n`;

export default (about: About, T: Translator) => `${sectionTitle(T.languages)}

  {\\centering
    ${about.languagesLevel.map(language => languageEntry(language, T)).join(languageSeparator())}
    \\par
  }`;
