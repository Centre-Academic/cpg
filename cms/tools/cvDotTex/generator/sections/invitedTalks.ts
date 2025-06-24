import sectionTitle from '../helpers/sectionTitle';
import formatDate from '../helpers/formatDate';
import { Dissemination } from '../../../../sanity.types';
import { Translator } from '../../types';

const talkEntry = ({ title, organization, location, start, end }: Dissemination, language: string) =>
`\\textbf{${title}}. \\textit{${organization}}. ${location} (${formatDate(language, start, end)})
\\vspace{\\smallspace}`;

export default (talks: Dissemination[], T: Translator, language: string) => `${sectionTitle(T.talks)}

    ${talks.map((talk) => talkEntry(talk, language)).join('\n\n')}`;
