import sectionTitle from '../helpers/sectionTitle';
import sectionSubtitle from '../helpers/sectionSubtitle';
import { Publication } from '../../../../sanity.types';
import { Translator } from '../../types';

const me = 'Pachón-García, C.';

const sectionSubtitleDictionary: Record<string, string> = {
    article: 'journalPapers',
    inproceedings: 'chaptersOfBooks',
    preprint: 'preprints',
};

const buildDoiUrl = (journal: string, doi: string) => journal === 'arXiv'
    ? `https://arxiv.org/abs/${doi}`
    : `https://doi.org/${doi}`;

const underlineMe = (list: string[]) => {
  list.splice(list.indexOf(me), 1, `\\underline{${me}}`);

  return list;
};

const commaSeparatedList = (list: string[]) => underlineMe(list).join('; ');

const publicationEntry = ({ authors, date, title, journal, location, doi, submitted, type }: Publication) =>
`${commaSeparatedList(authors)} ${date.substring(0, 4)}${type === 'preprint' && submitted ? ' (submitted for publication)' : ''}. \\textbf{${title}}. \\textit{${journal}}. ${location}, {\\color{blue}\\url{${buildDoiUrl(journal, doi)}}}
\\vspace{\\smallspace}`;

const publicationType = (type: string, publications: Publication[], T: Translator) =>
`${sectionSubtitle(T[sectionSubtitleDictionary[type]])}

${publications.map((publication) => publicationEntry(publication)).join('\n\n')}`;

function publicationEntriesByType(publications: Publication[], T: Translator) {
    const groupedPublications: {
        [key: keyof typeof sectionSubtitleDictionary]: Publication[];
    } = Object.groupBy(publications, ({ type }) => type);

    return Object.keys(sectionSubtitleDictionary).map(type => publicationType(type, groupedPublications[type], T)).join('\n\n');
}

export default (
    publications: Publication[],
    T: Translator,
) => `${sectionTitle(T.publications)}

${publicationEntriesByType(publications, T)}`;
