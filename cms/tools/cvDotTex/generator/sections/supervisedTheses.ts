import sectionTitle from '../helpers/sectionTitle';
import { SupervisedThesis } from '../../../../sanity.types';
import { Translator } from '../../types';

const me = 'Cristian Pachón-García';

const commaSeparatedList = (list: string[], T: Translator) => list.join(', ').replace(/, ([^,]*$)/, ` ${T.and} $1`);

const allSupervisorsWithoutMe = (supervisors: string[], cosupervisors: string[] = []) => {
    const all = [...supervisors, ...cosupervisors];

    all.splice(all.indexOf(me), 1);

    return all;
};

const supervisedThesisEntry = (
    { title, student, defenseDate, supervisors, cosupervisors, type, university }: SupervisedThesis,
    T: Translator,
    languageId: string,
) => `\\textbf{${title}}, ${T[type]}\\hspace*{\\fill} ${(new Intl.DateTimeFormat(languageId, { year: 'numeric', month: 'long' })).format(new Date(defenseDate))}\\par
{\\centering\\parbox[t]{0.90\\textwidth}{
\\textsf{${T.student}:} ${student}. \\textsf{${T.cosupervisedWith}} ${
    commaSeparatedList(
        allSupervisorsWithoutMe(supervisors, cosupervisors),
        T,
    )
}. \\textit{${university}}
}\\par}
\\vspace{\\smallspace}`;

export default (
    supervisedTheses: SupervisedThesis[],
    T: Translator,
    languageId: string,
) => `${sectionTitle(T.supervisedTheses)}

${supervisedTheses.map((supervisedThesis) => supervisedThesisEntry(supervisedThesis, T, languageId)).join('\n\n')}`;
