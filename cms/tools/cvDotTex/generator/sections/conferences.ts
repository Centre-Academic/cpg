import sectionTitle from '../helpers/sectionTitle';
import formatDate from '../helpers/formatDate';
import { Conference } from '../../../../sanity.types';
import { Translator } from '../../types';

const conferenceEntry = ({ title, event, location, start, end }: Conference, languageCode: string) =>
`\\textbf{${title}}. \\textit{${event}}. ${location} (${formatDate(languageCode, start, end)})
\\vspace{\\smallspace}`;

export default (conferences: Conference[], T: Translator, languageCode: string) => `${sectionTitle(T.conferencesAndWorkshops)}

${conferences.map(conference => conferenceEntry(conference, languageCode)).join('\n\n')}`;
