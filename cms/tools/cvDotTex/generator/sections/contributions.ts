import { Translator, CContribution } from '../../types';
import sectionTitle from '../helpers/sectionTitle';
import portableTextToLatex from '../helpers/portableTextToLatex';

const contributionEntry = ({ title, description, url }: CContribution) =>
  `\\textbf{${title}}, ${portableTextToLatex(description)} {\\color{blue}\\url{${url}}}
  \\vspace{\\smallspace}`;

export default (contributions: CContribution[], T: Translator) => `${sectionTitle(T.technicalContributions)}

  ${contributions.map((contribution) => contributionEntry(contribution)).join('\n\n')}`;
