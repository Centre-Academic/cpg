import type { CvSections, LanguageConfig } from '../types';

import getHeader from './sections/header';
import getAboutMe from './sections/aboutMe';
import getEducation from './sections/education';
import getPublications from './sections/publications';
import getTalks from './sections/talks';
import getContributions from './sections/technicalContributions';
import getSupervisedTheses from './sections/supervisedTheses';
import getTeachingExperience from './sections/teachingExperience';
import getRecognitions from './sections/recognitions';
import getResearchInterests from './sections/researchInterests';
import getExperience from './sections/experience';
import getLanguages from './sections/languages';

export default (
    data: CvSections,
    language: LanguageConfig,
    hideSensitiveData: boolean = false,
) => `%!LW recipe=latexmk (lualatex)

\\documentclass[a4paper,10pt]{article}

%%%%%%%%%%%%%%%%
%%% PACKAGES %%%
%%%%%%%%%%%%%%%%
\\usepackage[${language.name}]{babel}
\\usepackage{booktabs}
\\usepackage{calc}
\\usepackage[table]{xcolor}
\\usepackage{tikz}
\\usepackage[]{geometry}
\\usepackage{fontawesome5}
\\usepackage{academicons}
\\usepackage{array}
\\usepackage[hidelinks]{hyperref}

%%%%%%%%%%%%%%%%%%%%%%%%
%%% LENGTH VARIABLES %%%
%%%%%%%%%%%%%%%%%%%%%%%%
%%% Spaces %%%
\\newlength\\tinyspace\\setlength\\tinyspace{3pt}
\\newlength\\smallspace\\setlength\\smallspace{6pt}
\\newlength\\mediumspace\\setlength\\mediumspace{12pt}
\\newlength\\bigspace\\setlength\\bigspace{18pt}
%%% Layout %%%
\\newlength\\cvmargin\\setlength\\cvmargin{2\\bigspace}
\\setlength\\parindent{0pt} % no indentation

%%%%%%%%%%%%%%%%%%%
%%% PAGE LAYOUT %%%
%%%%%%%%%%%%%%%%%%%
\\geometry{
    margin=\\cvmargin,
    footskip=\\mediumspace,
    nohead,
    nomarginpar,
}
\\newlength\\cvdatecell\\setlength\\cvdatecell{0.16\\textwidth}
\\newlength\\cvcolsep\\setlength\\cvcolsep{0.02\\textwidth}

%%%%%%%%%%%%%%
%%% COLORS %%%
%%%%%%%%%%%%%%
\\definecolor{primary}{HTML}{2F4570}
\\definecolor{secondary}{HTML}{AEBDDA}

\\begin{document}

${getHeader(data.about, hideSensitiveData)}

${getAboutMe(data.about, language.i18n)}

${getEducation(data.education, language.i18n)}

${getPublications(data.publications, language.i18n)}

${getTalks(data.invitedTalks, data.contributedTalks, language.i18n, language.code + (language.region ? `-${language.region}` : ''))}

${getContributions(data.technicalContributions, language.i18n)}

${getSupervisedTheses(data.supervisedTheses, language.i18n, language.code + (language.region ? `-${language.region}` : ''))}

${getTeachingExperience(data.teachingExperience, language.i18n)}

${getRecognitions(data.recognitions, language.i18n, language.code + (language.region ? `-${language.region}` : ''))}

${getResearchInterests(data.about, language.i18n)}

${getExperience(data.experience, language.i18n)}

${getLanguages(data.about, language.i18n)}

\\end{document}`;
