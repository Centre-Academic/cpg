import { Recognition } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const recognitionEntry = ({ title, organisation, date }: Recognition, languageId: string) =>
`\\textbf{${title}}. \\textit{${organisation}} \\hspace*{\\fill} ${(new Intl.DateTimeFormat(languageId, { year: 'numeric', month: 'long' })).format(new Date(date))}
\\vspace{\\smallspace}`;

export default (recognitions: Recognition[], T: Translator, languageId: string) => `${sectionTitle(T.grantsHonoursAndAwards)}

${recognitions.map((recognition) => recognitionEntry(recognition, languageId)).join('\n\n')}`;
