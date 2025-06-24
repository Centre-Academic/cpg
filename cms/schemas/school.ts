import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'school',
    title: 'School',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'acronym',
            title: 'Acronym',
            type: 'string',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            name: 'name',
            acronym: 'acronym',
        },
        prepare: ({ name, acronym }) => ({
            title: `${name} (${acronym})`,
        }),
    },
});
