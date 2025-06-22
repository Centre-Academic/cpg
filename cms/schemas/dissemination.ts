import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'dissemination',
    title: 'Scientific disseminations',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'organization',
            title: 'Organization',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'event',
            title: 'Event',
            type: 'string',
        }),
        defineField({
            name: 'start',
            title: 'Start',
            type: 'date',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'end',
            title: 'End',
            type: 'date',
            validation: rule => rule.required().min(rule.valueOfField('start')),
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: ['congress', 'conference', 'seminar', 'workshop'],
                layout: 'radio',
                direction: 'horizontal',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'invited',
            title: 'Invited',
            type: 'boolean',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            location: 'location',
            date: 'start',
        },
        prepare: ({ title, location, date }) => ({
            title,
            subtitle: `${location[0].value} (${date})`,
        }),
    },
});
