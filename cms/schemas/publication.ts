import { defineField, defineType } from 'sanity';

export default defineType({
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
                list: ['journals', 'conferences & proceedings'],
                layout: 'radio',
                direction: 'horizontal',
            },
            initialValue: 'journals',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select:{
            title: 'title',
            subtitle: 'date',
        },
    },
});
