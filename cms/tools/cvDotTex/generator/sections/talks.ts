import sectionTitle from '../helpers/sectionTitle';
import sectionSubtitle from '../helpers/sectionSubtitle';
import { Dissemination } from '../../../../sanity.types';
import { Translator } from '../../types';

const talkEntry = ({ title, url, event, organization, location, date }: Dissemination, languageId: string) => {
    const titleText = !!url ? `\\href{${url}}{\\textbf{${title}}}` : `\\textbf{${title}}`;
    const eventText = !!event ? ` \\textit{${event}}.` : '';
    const organizationText = !!organization ? ` \\textit{Org: ${organization}}.` : '';

    return `${titleText}.${eventText}${organizationText} ${location} (${(new Intl.DateTimeFormat(languageId, { dateStyle: 'long' })).format(new Date(date))})
\\vspace{\\smallspace}`;
};

export default (
    invitedTalks: Dissemination[],
    contributedTalks: Dissemination[],
    T: Translator,
    languageId: string,
) => `${sectionTitle(T.lala)}

${sectionSubtitle(T.invitedTalks)}

${invitedTalks.map(invitedTalk => talkEntry(invitedTalk, languageId)).join('\n\n')}

${sectionSubtitle(T.contributedTalks)}

${contributedTalks.map(contributedTalk => talkEntry(contributedTalk, languageId)).join('\n\n')}`;