import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'recognition',
    title: 'Grants, honours & awards',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'organization',
            title: 'Organization',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'start',
            title: 'Start',
            type: 'date',
            options: {
                dateFormat: 'YYYY',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'end',
            title: 'End',
            type: 'date',
            options: {
                dateFormat: 'YYYY',
            },
            validation: rule => rule.required().min(rule.valueOfField('start')),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            start: 'start',
            end: 'end',
        },
        prepare: ({ title, start, end }) => ({
            title,
            subtitle: `${start.substring(0, 4)} - ${end.substring(0, 4)}`,
        }),
    },
});
