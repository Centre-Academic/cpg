import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'conference',
    title: 'Conferences & workshops',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'event',
            title: 'Event',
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
