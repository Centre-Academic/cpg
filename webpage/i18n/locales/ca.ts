import type { MessageContext } from '@intlify/core-base';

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
        dissemination: {
            name: 'divulgació científica',
            title: '@.capitalize:section.dissemination.name',
        },
    },
    message: {
        viewAll: ({ linked, named, values }: MessageContext) => values.gender === 'M'
            ? `Veure tots els ${linked(named('section') as string)}`
            : `Veure totes les ${linked(named('section') as string)}`,
        home: 'Inici',
        filter: 'Filtrar...',
        abstract: 'Resum',
        viewSource: 'Ves al codi',
    },
};
