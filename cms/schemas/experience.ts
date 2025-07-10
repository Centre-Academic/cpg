import { defineField, defineType } from 'sanity';

export const experience = defineType({
    type: 'document',
    name: 'experience',
    title: 'Experience',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'company',
            title: 'Company',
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
            validation: rule => rule.min(rule.valueOfField('start')),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'internationalizedArrayText',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            company: 'company',
            start: 'start',
            end: 'end',
        },
        prepare: ({ title, company, start, end }) => ({
            title: `[${company}] ${title[0].value}`,
            subtitle: `${start.substring(0, 4)} - ${end ? end.substring(0, 4) : 'present'}`,
        }),
    },
});
