import { defineField, defineType } from 'sanity';

export const person = defineType({
    type: 'document',
    name: 'person',
    title: 'People',
    fields: [
        defineField({
            name: 'firstName',
            title: 'First name',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'lastName',
            title: 'Last name',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'website',
            type: 'url',
        }),
    ],
    preview: {
        select: {
            firstName: 'firstName',
            lastName: 'lastName',
        },
        prepare: ({ firstName, lastName }) => ({
            title: `${firstName} ${lastName}`,
        }),
    },
});
