import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'dissemination',
    title: 'Scientific dissemination',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'url',
            title: 'Url',
            type: 'url',
        }),
        defineField({
            name: 'event',
            title: 'Event',
            type: 'string',
        }),
        defineField({
            name: 'organization',
            title: 'Organization',
            type: 'string',
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'date',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: ['congress', 'seminar', 'workshop'],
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
            date: 'date',
        },
        prepare: ({ title, location, date }) => ({
            title,
            subtitle: `${location[0].value} (${date})`,
        }),
    },
});
