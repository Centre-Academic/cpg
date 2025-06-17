import { Teaching } from '../../../../sanity.types';
import { Translator } from '../../types';
import sectionTitle from '../helpers/sectionTitle';
import capitalize from '../helpers/capitalize';

const teachingExperienceEntry = ({ academicYear, semester, place, subject, hours }: Teaching) =>
  `${academicYear.substring(0, 4)} - ${parseInt(academicYear.substring(0, 4)) + 1} & ${capitalize(semester)} & ${place} & ${subject} & ${hours}h. \\tabularnewline`;

export default (teachingExperience: Teaching[], T: Translator) => `${sectionTitle(T.teachingExperience)}

  \\newlength\\tablewidth\\setlength\\tablewidth{0.97\\textwidth}

  {
  \\centering
    \\begin{tabular}{%
      >{\\centering}p{0.15\\tablewidth}%
      >{\\centering}p{0.10\\tablewidth}%
      >{\\centering}p{0.35\\tablewidth}%
      >{\\centering}p{0.33\\tablewidth}%
      >{\\centering}p{0.07\\tablewidth}%
    }
      \\textbf{Academic year} &
      \\textbf{Semester} &
      \\textbf{Place} &
      \\textbf{Subject} &
      \\textbf{Hours} \\tabularnewline

      \\hline
      \\arrayrulecolor{white}\\hline\\hline
      \\arrayrulecolor{black}

      ${teachingExperience.map(teaching => teachingExperienceEntry(teaching)).join('\n\n')}

    \\end{tabular}\\par
  }`;
