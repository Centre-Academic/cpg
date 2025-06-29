export default {
    section: {
        publications: {
            name: 'publicacions',
            title: '@.capitalize:section.publications.name',
        },
        technicalContributions: {
            name: 'contribucions tècniques',
            title: '@.capitalize:section.technicalContributions.name',
        },
        scientificDissemination: {
            name: 'divulgació científica',
            title: '@.capitalize:section.scientificDissemination.name',
        },
        teaching: {
            name: 'docència',
            title: '@.capitalize:section.teaching.name',
        },
    },
    message: {
        viewAll: 'Veure totes les {elements} | Veure tots els {elements}',
        publications: 'publicacions',
        contributions: 'contribucions',
        talks: 'ponències',
        courses: 'cursos',
        home: 'Inici',
        filter: 'Filtrar...',
        abstract: 'Resum',
        viewSource: 'Ves al codi',
        first: 'primer',
        second: 'segon',
        semester: 'semestre',
        nthSemester: '@.capitalize:message.first @:message.semester | @.capitalize:message.second @:message.semester',
        currently: 'Actualment',
        allCourses: 'tots els cursos',
        noActiveCourses: 'No hi ha cap curs actiu en aquests moments. Pots navegar per {link} d\'altres anys.',
        online: 'En línia',
        officialSource: 'Web oficial',
    },
};
