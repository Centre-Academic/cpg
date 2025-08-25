import type { MessageContext } from '#i18n';

export default {
    page: {
        home: {
            title: '@:message.home - {name}',
        },
        publications: {
            title: '@:section.publications.title - {name}',
        },
        technicalContributions: {
            title: '@:section.technicalContributions.title - {name}',
        },
        scientificDissemination: {
            title: '@:section.scientificDissemination.title - {name}',
        },
        thesisOffer: {
            title: '@:section.thesisOffer.title - {name}',
        },
        supervisedTheses: {
            title: '@:section.supervisedTheses.title - {name}',
        },
        teaching: {
            title: '@:section.teaching.title - {name}',
        },
        privacyPolicy: {
            title: ({ linked, named }: MessageContext) => `${linked('page.privacyPolicy.capitalName')}${named('name') ? ` - ${named('name')}` : ''}`,
        },
    },
};
