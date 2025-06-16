import sectionTitle from '../helpers/sectionTitle';
import formatDate from '../helpers/formatDate';
import { Talk } from '../../../../sanity.types';
import { Translator } from '../../types';

const talkEntry = ({ title, organization, location, date }: Talk, language: string) =>
  `\\textbf{${title}}. \\textit{${organization}}. ${location} (${formatDate(language, date, date)})
  \\vspace{\\smallspace}`;

export default (talks: Talk[], T: Translator, language: string) => `${sectionTitle(T.talks)}

    ${talks.map((talk) => talkEntry(talk, language)).join('\n\n')}`;
