import { Recognition } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const recognitionEntry = ({ title, organization, start, end }: Recognition) =>
  `\\textbf{${title}}. \\textit{${organization}} \\hspace*{\\fill} ${start.substring(0, 4)} - ${end.substring(0, 4)}
  \\vspace{\\smallspace}`;

export default (recognitions: Recognition[], T: Translator) => `${sectionTitle(T.grantsHonoursAndAwards)}

  ${recognitions.map((recognition) => recognitionEntry(recognition)).join('\n\n')}`;

