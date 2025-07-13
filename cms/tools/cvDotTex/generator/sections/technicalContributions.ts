import { Translator, CTechnicalContribution } from '../../types';
import sectionTitle from '../helpers/sectionTitle';
import portableTextToLatex from '../helpers/portableTextToLatex';

const contributionEntry = ({ title, description, url }: CTechnicalContribution) =>
`\\textbf{${title}}, ${portableTextToLatex(description)} {\\color{blue}\\url{${url}}}
\\vspace{\\smallspace}`;

export default (technicalContributions: CTechnicalContribution[], T: Translator) => `${sectionTitle(T.technicalContributions)}

${technicalContributions.map((contribution) => contributionEntry(contribution)).join('\n\n')}`;
