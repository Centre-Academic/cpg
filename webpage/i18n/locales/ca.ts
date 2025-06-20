import type { MessageContext } from '@intlify/core-base';

export default {
    section: {
        publications: {
            name: 'publicacions',
            title: '@.capitalize:section.publications.name',
        },
    },
    message: {
        viewAll: ({ linked, named, values }: MessageContext) => values.gender === 'M'
            ? `Veure tots els ${linked(named('section') as string)}`
            : `Veure totes les ${linked(named('section') as string)}`,
        home: 'Inici',
        filter: 'Filtrar...',
        abstract: 'Resum',
    },
};
