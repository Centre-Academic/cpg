import { defineField, defineType } from 'sanity';
import type { PublicationLinkList, ThesisLinkList } from '../sanity.types';
import { ArchiveIcon } from '@sanity/icons/Archive';
import { BookIcon } from '@sanity/icons/Book';
import { CodeIcon } from '@sanity/icons/Code';

type LinkList = PublicationLinkList | ThesisLinkList;

const sourceOptionsList = {
    publication: [
        { title: 'Journal', value: 'journal' },
        { title: 'arXiv', value: 'arxiv' },
    ],
    thesis: [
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
