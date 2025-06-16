import sectionTitle from '../helpers/sectionTitle';
import sectionSubtitle from '../helpers/sectionSubtitle';
import { Publication } from '../../../../sanity.types';
import { Translator } from '../../types';

const me = 'Pachón-García, C.';

const underlineMe = (list: string[]) => {
  list.splice(list.indexOf(me), 1, `\\underline{${me}}`);

  return list;
};

const commaSeparatedList = (list: string[]) => underlineMe(list).join('; ');

const publicationEntry = ({ authors, date, title, journal, location, doi }: Publication) =>
  `${commaSeparatedList(authors)} ${date.substring(0, 4)}. \\textbf{${title}}. \\textit{${journal}}. ${location}, {\\color{blue}\\url{${doi}}}
  \\vspace{\\smallspace}`;

export default (
    publications: { journals: Publication[]; conferencesAndProceedings: Publication[]; },
    T: Translator,
) => `${sectionTitle(T.publications)}

${sectionSubtitle(T.journals)}

${publications.journals.map((publication) => publicationEntry(publication)).join('\n\n')}

${sectionSubtitle(T.conferencesAndProceedings)}

${publications.conferencesAndProceedings.map((publication) => publicationEntry(publication)).join('\n\n')}`;
