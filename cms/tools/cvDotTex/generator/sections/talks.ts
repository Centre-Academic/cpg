import sectionTitle from '../helpers/sectionTitle';
import sectionSubtitle from '../helpers/sectionSubtitle';
import capitalize from '../helpers/capitalize';
import { Talk } from '../../../../sanity.types';
import { Translator } from '../../types';

const talkEntry = ({ title, url, event, organiser, location, date }: Talk, T: Translator, languageId: string) => {
    const titleText = !!url ? `\\href{${url}}{\\textbf{${title}}}` : `\\textbf{${title}}`;
    const eventText = !!event ? ` \\textit{${capitalize(event)}}.` : '';
    const organiserText = !!organiser ? ` \\textit{Org: ${organiser}}.` : '';
    const locationText = location.online ? T.online : [location.city, location.country].join(', ');

    return `${titleText}.${eventText}${organiserText} ${locationText} (${(new Intl.DateTimeFormat(languageId, { dateStyle: 'long' })).format(new Date(date))})
\\vspace{\\smallspace}`;
};

export default (
    invitedTalks: Talk[],
    contributedTalks: Talk[],
    T: Translator,
    languageId: string,
) => `${sectionTitle(T.scientificDissemination)}

${sectionSubtitle(T.invitedTalks)}

${invitedTalks.map(invitedTalk => talkEntry(invitedTalk, T, languageId)).join('\n\n')}

${sectionSubtitle(T.contributedTalks)}

${contributedTalks.map(contributedTalk => talkEntry(contributedTalk, T, languageId)).join('\n\n')}`;