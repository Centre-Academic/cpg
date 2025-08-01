import { Translator, PersonalInformationAndAbout } from '../../types';
import sectionTitle from '../helpers/sectionTitle';
import capitalize from '../helpers/capitalize';

const languageEntry = (
    { language, level }: { language: string; level: string },
    T: Translator,
) => `\\textbf{${capitalize(T[language])}}: ${capitalize(T[level])}%`;

const languageSeparator = () => `\n    \\hspace{\\mediumspace}$\\sim$\\hspace{\\mediumspace}\n    `;

export default (about: PersonalInformationAndAbout, T: Translator) => `${sectionTitle(T.languages)}

{
\\centering
    ${about.languagesLevel.map(language => languageEntry(language, T)).join(languageSeparator())}
\\par
}`;
