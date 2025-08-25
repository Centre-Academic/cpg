export default {
    section: {
        group: {
            research: {
                name: 'research',
                title: '@.capitalize:section.group.research.name',
            },
            academy: {
                name: 'academy',
                title: '@.capitalize:section.group.academy.name',
            },
        },
        publications: {
            name: 'publications',
            title: '@.capitalize:section.publications.name',
        },
        technicalContributions: {
            name: 'technical contributions',
            title: '@.capitalize:section.technicalContributions.name',
        },
        scientificDissemination: {
            name: 'scientific dissemination',
            title: '@.capitalize:section.scientificDissemination.name',
        },
        thesisOffer: {
            name: 'thesis offer',
            title: '@.capitalize:section.thesisOffer.name',
        },
        supervisedTheses: {
            name: 'supervised theses',
            title: '@.capitalize:section.supervisedTheses.name',
        },
        teaching: {
            name: 'teaching',
            title: '@.capitalize:section.teaching.name',
        },
    },
    message: {
        viewAll: 'View all {elements}',
        home: 'Home',
        publications: 'publications',
        contributions: 'contributions',
        talks: 'talks',
        courses: 'courses',
        filter: 'Filter...',
        abstract: 'Abstract',
        viewSource: 'View source ({language})',
        first: 'first',
        second: 'second',
        semester: 'semester',
        nthSemester: '@.capitalize:message.first @:message.semester | @.capitalize:message.second @:message.semester',
        currently: 'Currently',
        allCourses: 'all courses',
        noActiveCourses: 'There are no active courses at the moment. You can browse {link} from other years.',
        online: 'Online',
        officialSource: 'Official source',
        theses: 'theses',
        cosupervisedWith: 'Co-supervised with {supervisors}',
        and: 'and',
        phdThesis: 'PhD thesis',
        mscThesis: 'Master thesis',
        bscThesis: 'Bachelor thesis',
        phd: 'PhD',
        msc: 'MSc',
        bsc: 'BSc',
        aimedAt: 'Target students',
        apply: 'Apply',
        noThesisOffer: '',
        labelEmail: 'Email me',
        contactEmailOkHeading: 'Success!',
        contactEmailOkText: 'I will contact you as soon as possible.',
        contactEmailKoHeading: 'Error...',
        contactEmailKoText: 'The platform is experiencing some issues. We will fix it as soon as possible.',
        close: 'Close',
    },
    form: {
        title: 'Contact form',
        address: 'Email',
        subject: 'Subject',
        body: 'Body',
        invalidEmail: 'Invalid email',
        requiredField: 'Required field',
        requiredConsent: 'You must accept the privacy policy to submit the form.',
        submit: 'Submit',
        apply: {
            title: 'Apply to thesis offer',
            info: 'You are about to apply to the thesis offer {thesisTitle}. Please, insert your email address and I will contact you.',
            subject: 'Thesis offer request',
            body: 'Thesis requested: {thesisTitle}\n\nApplicant email: {email}',
        },
        consentMessage: 'I accept the {link} and the processing of my data for the purpose of handling this inquiry.',
    },
    page: {
        home: {
            description: '',
        },
        publications: {
            description: '',
        },
        technicalContributions: {
            description: '',
        },
        scientificDissemination: {
            description: '',
        },
        thesisOffer: {
            description: '',
        },
        supervisedTheses: {
            description: '',
        },
        teaching: {
            description: '',
        },
        privacyPolicy: {
            capitalName: 'Privacy Policy',
            name: 'privacy policy',
            description: '',
        },
    },
};
