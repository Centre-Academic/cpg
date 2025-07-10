import { defineField, defineType } from 'sanity';
import type { PublicationLinkList, SupervisedThesisLinkList } from '../sanity.types';
import { BookIcon, ArchiveIcon, CodeIcon } from '@sanity/icons';

type LinkList = PublicationLinkList | SupervisedThesisLinkList;

const sourceOptionsList = {
    publication: [
        { title: 'Journal', value: 'journal' },
        { title: 'arXiv', value: 'arxiv' },
    ],
    supervisedThesis: [
        { title: 'Manuscript', value: 'manuscript' },
        { title: 'Code', value: 'code' },
    ],
};

export default (type: keyof typeof sourceOptionsList) => defineType({
    type: 'array',
    name: `${type}LinkList`,
    of: [{
        name: 'link',
        title: 'Link',
        type: 'object',
        fields: [
            defineField({
                name: 'source',
                title: 'Source',
                type: 'string',
                options: {
                    list: sourceOptionsList[type],
                    layout: 'radio',
                    direction: 'horizontal',
                },
                validation: rule => rule.required(),
            }),
            defineField({
                name: 'url',
                title: 'Url',
                type: 'url',
                validation: rule => rule.required(),
            }),
        ],
        preview: {
            select: {
                source: 'source',
                url: 'url',
            },
            prepare: ({ source, url }) => ({
                title: source,
                subtitle: url,
                icon: {
                    journal: BookIcon,
                    arxiv: ArchiveIcon,
                    manuscript: BookIcon,
                    code: CodeIcon,
                }[source as string],
            }),
        },
    }],
    validation: rule => rule.custom((links: LinkList | undefined) => {
        if (!links) return true;

        const sources = links.map(({ source }) => source);
        const uniqueSources = [...new Set(sources)];

        if (sources.length === uniqueSources.length) return true;

        uniqueSources.forEach((source) => sources.splice(sources.indexOf(source)!, 1));

        return `Sources must be unique. Repeated: ${[...new Set(sources)].join(', ')}`;
    }),
});
