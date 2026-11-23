import { Teaching } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';

const teachingExperienceEntry = ({ academicYear, subject, programme, school, hours, ects }: Teaching) =>
  `${academicYear}\\,--\\,${academicYear + 1} & ${programme}, ${school} & ${subject} & ${hours}h.${ects ? `\\,(${ects} ECTS)` : ''} \\\\`;

export default (teachingExperience: Teaching[], T: Translator) => `${sectionTitle(T.teachingExperience)}

\\newlength\\tablewidth\\setlength\\tablewidth{0.97\\textwidth}

{
\\centering
  \\begin{tabular}{llll}
    \\textbf{Academic year}
    & \\textbf{Place}
    & \\textbf{Subject}
    & \\\\

    \\midrule

    ${teachingExperience.map(teaching => teachingExperienceEntry(teaching)).join('\n\n    ')}

  \\end{tabular}\\par
}`;
