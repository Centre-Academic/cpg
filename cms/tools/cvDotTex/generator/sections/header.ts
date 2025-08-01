import { PersonalInformationAndAbout } from '../../types';

export default (about: PersonalInformationAndAbout, hideSensitiveData: boolean = false) => `\\begin{center}
    {\\color{primary}\\huge\\textsc{${about.name} ${about.surname}}} \\\\
    \\vspace{\\tinyspace}
    {\\large ${about.title}} \\\\
    ${hideSensitiveData ? '' : `\\vspace{\\tinyspace}
    · · · \\\\
    \\vspace{\\tinyspace}
    {\\footnotesize
        {\\color{primary}\\faBirthdayCake} ${about.birthYear}
        \\hspace{\\smallspace}
        \\href{${about.location.mapsPointer}}{{\\color{primary}\\faMapMarker} ${about.location.title}}
        \\hspace{\\smallspace}
        \\href{tel:${about.phoneNumber}}{{\\color{primary}\\faPhone} ${about.phoneNumber}}
        \\\\
        \\href{mailto:${about.email}}{{\\color{primary}\\faEnvelope} ${about.email}}
        \\hspace{\\smallspace}
        \\href{https://orcid.org/${about.orcid}}{{\\color{primary}\\faOrcid} ${about.orcid}}
        \\hspace{\\smallspace}
        \\href{${about.scholar}}{{\\color{primary}\\aiGoogleScholar} Cristian Pachón-García}
        \\hspace{\\smallspace}
        \\href{https://github.com/${about.github}}{{\\color{primary}\\faGithub} ${about.github}}
    }`}
\\end{center}`;
