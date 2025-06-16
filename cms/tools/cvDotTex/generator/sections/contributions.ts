import { Contribution } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const contributionEntry = ({ title, description, url }: Contribution) =>
  `\\textbf{${title}}, ${description}. {\\color{blue}\\url{${url}}}
  \\vspace{\\smallspace}`;

export default (contributions: Contribution[], T: Translator) => `${sectionTitle(T.technicalContributions)}

  ${contributions.map((contribution) => contributionEntry(contribution)).join('\n\n')}`;
