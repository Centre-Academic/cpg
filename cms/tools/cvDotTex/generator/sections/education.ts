import { Education } from '../../../../sanity.types';
import sectionTitle from '../helpers/sectionTitle';
import { Translator } from '../../types';

const commaSeparatedList = (list: string[], T: Translator) => list.slice(0, -1).join(', ').concat(` ${T.and} `, list.pop() as string);

const educationEntry = (
    { title, start, end, thesis, advisors, program, department, university }: Education,
    T: Translator,
) => `\\textbf{${title}} \\hspace*{\\fill} ${start.substring(0, 4)} - ${end ? end.substring(0, 4) : T.present} \\par`.concat(
    thesis ? `\n\\hspace{0.05\\textwidth}\\textsf{${T.thesis}:} ${thesis}\\par` : '',
    advisors ? `\n\\hspace{0.05\\textwidth}\\textsf{${advisors.length > 1 ? T.advisors : T.advisor}:} ${commaSeparatedList(advisors, T)}\\par` : '',
    program ? `\n\\hspace{0.05\\textwidth}\\textsf{${T.program}:} ${program}\\par` : '',
    department ? `\n\\hspace{0.05\\textwidth}\\textsf{${T.department}:} ${department}\\par` : '',
    university ? `\n\\hspace{0.05\\textwidth}\\textsf{${T.university}:} ${university}\\par` : '',
    `\n\\vspace{\\smallspace}`,
);

export default (education: Education[], T: Translator) => `${sectionTitle(T.education)}

${education.map(entry => educationEntry(entry, T)).join('\n\n')}`;
