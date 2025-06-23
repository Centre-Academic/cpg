import type { MessageContext } from '@intlify/core-base';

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
        dissemination: {
            name: 'divulgacion científica',
            title: '@.capitalize:section.dissemination.name',
        },
    },
    message: {
        viewAll: ({ linked, named, values }: MessageContext) => values.gender === 'M'
            ? `Ver todos los ${linked(named('section') as string)}`
            : `Ver todas las ${linked(named('section') as string)}`,
        home: 'Inicio',
        filter: 'Filtrar...',
        abstract: 'Resumen',
        viewSource: 'Ver código',
    },
};
