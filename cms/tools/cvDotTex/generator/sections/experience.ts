import { Experience } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const experienceEntry = ({ title, company, description, start, end }: Experience, T: Translator) =>
  `\\textbf{${title}}, \\textit{${company}} \\hspace*{\\fill} ${start.substring(0, 4)} - ${end ? end.substring(0, 4) : T.present} \\par
    {\\centering\\parbox[t]{0.90\\textwidth}{${description}}\\par}
  \\vspace{\\smallspace}`;

export default (experience: Experience[], T: Translator) => `${sectionTitle(T.experience)}

    ${experience.map((experienceItem) => experienceEntry(experienceItem, T)).join('\n\n')}`;
