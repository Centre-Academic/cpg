import { defineField, defineType } from 'sanity';

export const education = defineType({
    type: 'document',
    name: 'education',
    title: 'Education',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'internationalizedArrayString',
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
            validation: rule => rule.min(rule.valueOfField('start')),
        }),
        defineField({
            name: 'thesis',
            title: 'Thesis',
            type: 'string',
        }),
        defineField({
            name: 'advisors',
            title: 'Advisors',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                sortable: false,
                layout: 'tags',
            },
        }),
        defineField({
            name: 'programme',
            title: 'Programme',
            type: 'string',
        }),
        defineField({
            name: 'department',
            title: 'Department',
            type: 'internationalizedArrayString',
        }),
        defineField({
            name: 'university',
            title: 'University',
            type: 'string',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            start: 'start',
            end: 'end',
        },
        prepare: ({ title, start, end }) => ({
            title: title[0].value,
            subtitle: `${start.substring(0, 4)} - ${end ? end.substring(0, 4) : 'present'}`,
        }),
    },
});
