import type { MessageContext } from '@intlify/core-base';

export default {
    section: {
        group: {
            research: {
                name: 'recerca',
                title: '@.capitalize:section.group.research.name',
            },
            academy: {
                name: 'acadèmia',
                title: '@.capitalize:section.group.academy.name',
            },
        },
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
        thesisOffer: {
            name: 'oferta de tesis',
            title: '@.capitalize:section.thesisOffer.name',
        },
        supervisedTheses: {
            name: 'tesis supervisades',
            title: '@.capitalize:section.supervisedTheses.name',
        },
        teaching: {
            name: 'docència',
            title: '@.capitalize:section.teaching.name',
        },
    },
    message: {
        viewAll: 'Veure totes les {elements} | Veure tots els {elements}',
        home: 'Inici',
        publications: 'publicacions',
        contributions: 'contribucions',
        talks: 'ponències',
        courses: 'cursos',
        filter: 'Filtrar...',
        abstract: 'Resum',
        viewSource: 'Ves al codi ({language})',
        first: 'primer',
        second: 'segon',
        semester: 'semestre',
        nthSemester: '@.capitalize:message.first @:message.semester | @.capitalize:message.second @:message.semester',
        currently: 'Actualment',
        allCourses: 'tots els cursos',
        noActiveCourses: 'No hi ha cap curs actiu en aquests moments. Pots navegar per {link} d\'altres anys.',
        online: 'En línia',
        officialSource: 'Web oficial',
        theses: 'tesis',
        cosupervisedWith: 'Co-supervisat amb {supervisors}',
        and: 'i',
        phdThesis: 'Tesi doctoral',
        mscThesis: 'Treball final de màster',
        bscThesis: 'Treball final de grau',
        phd: 'doctorat',
        msc: 'màster',
        bsc: 'grau',
        aimedAt: 'Dirida a estudiants de',
        apply: 'M\'interessa',
        noThesisOffer: '',
        labelEmail: 'Contacta\'m',
        contactEmailOkHeading: 'Enviat!',
        contactEmailOkText: 'Em posaré en contacte amb tu el més aviat possible.',
        contactEmailKoHeading: 'Error...',
        contactEmailKoText: 'La plataforma està sofrint algun problema. L\'arreglarem el més aviat possible.',
        close: 'Tanca',
    },
    form: {
        title: 'Formulari de contacte',
        address: 'Correu electrònic',
        subject: 'Assumpte',
        body: 'Missatge',
        invalidEmail: 'Email no vàlid',
        requiredField: 'Camp obligatori',
        requiredConsent: 'Has d\'accepar la política de privacitat per a poder enviar el formulari.',
        submit: 'Envia',
        apply: {
            title: 'Aplica a l\'oferta de tesi',
            info: 'Estàs a punt d\'aplicar a l\'oferta de tesi {thesisTitle}. Escriu el teu correu electrònic i em posaré en contacte amb tu.',
            subject: 'Sol·licitud d\'oferta de tesi',
            body: 'Tesi sol·licitada: {thesisTitle}',
        },
        consentMessage: 'Accepto la {link} i el tractament de les meves dades per gestionar aquesta consulta.',
    },
    page: {
        home: {
            title: '@:message.home - {name}',
            description: '',
        },
        publications: {
            title: '@:section.publications.title - {name}',
            description: '',
        },
        technicalContributions: {
            title: '@:section.technicalContributions.title - {name}',
            description: '',
        },
        scientificDissemination: {
            title: '@:section.scientificDissemination.title - {name}',
            description: '',
        },
        thesisOffer: {
            title: '@:section.thesisOffer.title - {name}',
            description: '',
        },
        supervisedTheses: {
            title: '@:section.supervisedTheses.title - {name}',
            description: '',
        },
        teaching: {
            title: '@:section.teaching.title - {name}',
            description: '',
        },
        privacyPolicy: {
            capitalName: 'Política de privadesa',
            name: 'política de privadesa',
            description: '',
            title: ({ linked, named }: MessageContext) => `${linked('page.privacyPolicy.capitalName')}${named('name') ? ` - ${named('name')}` : ''}`,
        },
    },
};
