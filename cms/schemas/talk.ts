import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'talk',
    title: 'Invited talks',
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
    ],
    preview: {
        select: {
            title: 'title',
            organization: 'organization',
            date: 'date',
        },
        prepare: ({ title, organization, date }) => ({
            title,
            subtitle: `${date} (${organization})`,
        }),
    },
});
