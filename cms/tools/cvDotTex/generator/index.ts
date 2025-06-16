import type { CvSections, Translator } from '../types';

import getHeader from './sections/header';
import getAboutMe from './sections/aboutMe';
import getEducation from './sections/education.js';
import getPublications from './sections/publications.js';
import getConferences from './sections/conferences.js';
import getTalks from './sections/talks.js';
import getRecognitions from './sections/recognitions.js';
import getContributions from './sections/contributions.js';
import getTeachingExperience from './sections/teachingExperience.js';
import getResearchInterests from './sections/researchInterests.js';
import getExperience from './sections/experience.js';
import getLanguages from './sections/languages.js';

export default (data: CvSections, language: string, T: Translator) => `\\documentclass[a4paper,10pt]{article}

%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%%%%%%%%%%%%%%%%   LUALATEX   %%%%%%%%%%%%%%%%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

%%%%%%%%%%%%%%%%
%%% PACKAGES %%%
%%%%%%%%%%%%%%%%
\\usepackage[${language}]{babel}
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
\\setlength\\tabcolsep{0pt}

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

${getHeader(data.about)}

${getAboutMe(data.about, T)}

${getEducation(data.education, T)}

${getPublications(data.publications, T)}

${getConferences(data.conferences, T, language)}

${getTalks(data.talks, T, language)}

${getRecognitions(data.recognitions, T)}

${getContributions(data.contributions, T)}

${getTeachingExperience(data.teachingExperience, T)}

${getResearchInterests(data.about, T)}

${getExperience(data.experience, T)}

${getLanguages(data.about, T)}

\\end{document}`;
