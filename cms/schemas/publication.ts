import { defineField, defineType } from 'sanity';
import type { Publication } from '../sanity.types';
import { BookIcon, ArchiveIcon } from '@sanity/icons';

export const publication = defineType({
    type: 'document',
    name: 'publication',
    title: 'Publications',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'abstract',
            title: 'Abstract',
            type: 'techText',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'date',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'authors',
            title: 'Authors',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                sortable: false,
                layout: 'tags',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'journal',
            title: 'Journal',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'doi',
            title: 'DOI',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: ['article', 'inproceedings', 'preprint'],
                layout: 'dropdown',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'submitted',
            title: 'Submitted for publication',
            type: 'boolean',
            hidden: ({ document }) => document?.type !== 'preprint',
        }),
        defineField({
            name: 'links',
            title: 'Links',
            type: 'array',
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
                            list: [{
                                title: 'Journal',
                                value: 'journal',
                            }, {
                                title: 'arXiv',
                                value: 'arxiv',
                            }],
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
                        }[source as string],
                    }),
                },
            }],
            validation: rule => rule.custom((links: Publication['links']) => {
                if (!links) return true;

                const sources = links.map(({ source }) => source);
                const uniqueSources = [...new Set(sources)];

                if (sources.length === uniqueSources.length) return true;

                uniqueSources.forEach((source) => sources.splice(sources.indexOf(source)!, 1));

                return `Sources must be unique. Repeated: ${[...new Set(sources)].join(', ')}`;
            }),
        }),
    ],
    preview: {
        select:{
            title: 'title',
            subtitle: 'date',
        },
    },
});
