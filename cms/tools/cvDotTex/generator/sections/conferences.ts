import sectionTitle from '../helpers/sectionTitle';
import formatDate from '../helpers/formatDate';
import { Conference } from '../../../../sanity.types';
import { Translator } from '../../types';

const conferenceEntry = ({ title, event, location, start, end }: Conference, language: string) =>
  `\\textbf{${title}}. \\textit{${event}}. ${location} (${formatDate(language, start, end)})
  \\vspace{\\smallspace}`;

export default (conferences: Conference[], T: Translator, language: string) => `${sectionTitle(T.conferencesAndWorkshops)}

  ${conferences.map(conference => conferenceEntry(conference, language)).join('\n\n')}`;
