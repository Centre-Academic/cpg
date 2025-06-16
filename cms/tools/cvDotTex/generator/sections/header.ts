import { About } from '../../../../sanity.types';

export default (about: About) => `\\begin{center}
    {\\color{primary}\\huge\\textsc{${about.name}}} \\\\
    \\vspace{\\tinyspace}
    {\\large ${about.title}} \\\\
    \\vspace{\\tinyspace}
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
        \\href{${about.scholar.url}}{{\\color{primary}\\aiGoogleScholar} ${about.scholar.title}}
        \\hspace{\\smallspace}
        \\href{https://github.com/${about.github}}{{\\color{primary}\\faGithub} ${about.github}}
    }
\\end{center}`;
