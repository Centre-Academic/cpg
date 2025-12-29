import sectionTitle from '../helpers/sectionTitle';
import { CThesis, Translator } from '../../types';

const me = 'Cristian Pachón-García';

const commaSeparatedList = (list: string[], T: Translator) => list.join(', ').replace(/, ([^,]*$)/, ` ${T.and} $1`);

const thesisEntry = (
    { title, student, defenseDate, supervisors, degree, university }: CThesis,
    T: Translator,
    languageId: string,
) => `\\textbf{${title}}, ${T[degree]}\\hspace*{\\fill} ${(new Intl.DateTimeFormat(languageId, { year: 'numeric', month: 'long' })).format(new Date(defenseDate))}\\par
{\\centering\\parbox[t]{0.90\\textwidth}{
\\textsf{${T.student}:} ${student}. \\textsf{${T.cosupervisedWith}} ${
    commaSeparatedList(
        supervisors.filter(s => s !== me),
        T,
    )
}. \\textit{${university}}
}\\par}
\\vspace{\\smallspace}`;

export default (
    theses: CThesis[],
    T: Translator,
    languageId: string,
) => `${sectionTitle(T.supervisedTheses)}

${theses.map((thesis) => thesisEntry(thesis, T, languageId)).join('\n\n')}`;
