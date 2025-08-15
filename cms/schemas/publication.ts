import { defineField, defineType, Reference } from 'sanity';
import linkList from './linkList';
import { apiVersion } from '../env';
import { nameVariants } from '../../project.config';

export const publicationLinkList = linkList('publication');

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
            type: 'internationalizedArrayTechText',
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
            of: [{
                type: 'reference',
                to: [{ type: 'person' }],
            }],
            validation: rule => rule.required().custom<Reference[]>(async (value, context) => {
                const ids = value?.map(s => s._ref);
                const names = await context.getClient({ apiVersion }).fetch<string[]>(
                    `*[_type == 'person' && _id in $ids]{
                        'name': firstName + ' ' + lastName,
                    }.name`,
                    { ids },
                );

                return names.some(name => name === nameVariants.doctorName)
                    || 'Required Cristian as supervisor.';
            }),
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
            type: 'publicationLinkList',
        }),
    ],
    preview: {
        select:{
            title: 'title',
            subtitle: 'date',
        },
    },
});
