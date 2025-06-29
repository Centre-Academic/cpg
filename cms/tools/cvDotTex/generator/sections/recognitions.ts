import { Recognition } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const recognitionEntry = ({ title, organisation, date }: Recognition) =>
`\\textbf{${title}}. \\textit{${organisation}} \\hspace*{\\fill} ${date.substring(0, 4)}
\\vspace{\\smallspace}`;

export default (recognitions: Recognition[], T: Translator) => `${sectionTitle(T.grantsHonoursAndAwards)}

${recognitions.map((recognition) => recognitionEntry(recognition)).join('\n\n')}`;

