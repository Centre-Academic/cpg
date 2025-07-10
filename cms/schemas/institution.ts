import { defineField, defineType } from 'sanity';

export const institution = defineType({
    type: 'document',
    name: 'institution',
    title: 'Institution',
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
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: [
                    'university',
                    { title: 'Research group', value: 'researchGroup' },
                    'society',
                    'agency',
                ],
                layout: 'radio',
            },
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            name: 'name',
            acronym: 'acronym',
            type: 'type',
        },
        prepare: ({ name, acronym, type }) => ({
            title: `${name} (${acronym})`,
            subtitle: type,
        }),
    },
});
