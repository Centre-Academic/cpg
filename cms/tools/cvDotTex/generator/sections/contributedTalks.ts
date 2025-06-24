import sectionTitle from '../helpers/sectionTitle';
import formatDate from '../helpers/formatDate';
import { Dissemination } from '../../../../sanity.types';
import { Translator } from '../../types';

const talkEntry = ({ title, event, location, start, end }: Dissemination, languageCode: string) =>
`\\textbf{${title}}. \\textit{${event}}. ${location} (${formatDate(languageCode, start, end)})
\\vspace{\\smallspace}`;

export default (talks: Dissemination[], T: Translator, languageCode: string) => `${sectionTitle(T.conferencesAndWorkshops)}

${talks.map(talk => talkEntry(talk, languageCode)).join('\n\n')}`;
