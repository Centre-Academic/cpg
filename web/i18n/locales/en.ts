import type { MessageContext } from '@intlify/core-base';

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
      body: 'Thesis requested: {thesisTitle}',
    },
    consentMessage: 'I accept the {link} and the processing of my data for the purpose of handling this inquiry.',
  },
  page: {
    home: {
      title: '@:message.home - {name}',
      description: 'Official website about Cristian Pachón García, with information on the most relevant milestones of his professional and academic career within the technological sector in the field of machine learning',
    },
    publications: {
      title: '@:section.publications.title - {name}',
      description: `List of articles published in journals, conferences and other areas of scientific interest throughout Cristian's career as a researcher`,
    },
    technicalContributions: {
      title: '@:section.technicalContributions.title - {name}',
      description: `Collection of packages written and published on the most relevant platforms in the machine learning sector. Languages: Python, R`,
    },
    scientificDissemination: {
      title: '@:section.scientificDissemination.title - {name}',
      description: `List of scientifically based presentations given at conferences and workshops in different parts of Spain and Europe to which he has been invited or attended`,
    },
    thesisOffer: {
      title: '@:section.thesisOffer.title - {name}',
      description: `List of thesis projects available for undergraduate, master's, or doctoral students, typically including theoretical and applied components. Some programming fluency is required`,
    },
    supervisedTheses: {
      title: '@:section.supervisedTheses.title - {name}',
      description: `List of directed and supervised theses in the different disciplines where data is involved: machine learning, artificial intelligence, data science, statistics and operations research`,
    },
    teaching: {
      title: '@:section.teaching.title - {name}',
      description: `Semester calendar of teaching at Catalan public universities (UPC and URV)`,
    },
    privacyPolicy: {
      capitalName: 'Privacy Policy',
      name: 'privacy policy',
      description: `Find out how we process your data and what options you have to manage it`,
      title: ({ linked, named }: MessageContext) => `${linked('page.privacyPolicy.capitalName')}${named('name') ? ` - ${named('name')}` : ''}`,
    },
  },
};
