export default {
    section: {
        publications: {
            name: 'publicaciones',
            title: '@.capitalize:section.publications.name',
        },
        technicalContributions: {
            name: 'contribuciones técnicas',
            title: '@.capitalize:section.technicalContributions.name',
        },
        scientificDissemination: {
            name: 'divulgacion científica',
            title: '@.capitalize:section.scientificDissemination.name',
        },
        teaching: {
            name: 'docencia',
            title: '@.capitalize:section.teaching.name',
        },
    },
    message: {
        viewAll: 'Ver todas las {elements} | Ver todos los {elements}',
        publications: 'publicaciones',
        contributions: 'contribuciones',
        talks: 'ponencias',
        courses: 'cursos',
        home: 'Inicio',
        filter: 'Filtrar...',
        abstract: 'Resumen',
        viewSource: 'Ver código',
        first: 'primer',
        second: 'segundo',
        semester: 'semestre',
        nthSemester: '@.capitalize:message.first @:message.semester | @.capitalize:message.second @:message.semester',
        currently: 'Actualmente',
        allCourses: 'todos los cursos',
        noActiveCourses: 'No hay ningún curso activo en estos momentos. Puedes navegar por {link} de otros años.',
        online: 'En línea',
        officialSource: 'Web oficial',
    },
};
