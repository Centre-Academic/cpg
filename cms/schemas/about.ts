import { defineField, defineType } from 'sanity';

export default defineType({
    type: 'document',
    name: 'about',
    title: 'About',
    groups: [
        { name: 'personal', title: 'Personal' },
        { name: 'contact', title: 'Contact' },
        { name: 'social', title: 'Social' },
    ],
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            group: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'title',
            title: 'Title',
            type: 'internationalizedArrayString',
            group: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'birthYear',
            title: 'Birth year',
            type: 'string',
            group: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'object',
            group: 'contact',
            fields: [
                defineField({
                    name: 'title',
                    title: 'Title',
                    type: 'string',
                    validation: rule => rule.required(),
                }),
                defineField({
                    name: 'mapsPointer',
                    title: 'Maps Pointer',
                    type: 'url',
                    validation: rule => rule.required(),
                }),
            ],
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'phoneNumber',
            title: 'Phone number',
            type: 'string',
            group: 'contact',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            group: 'contact',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'orcid',
            title: 'Orcid',
            type: 'string',
            group: 'social',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'scholar',
            title: 'Scholar',
            type: 'object',
            group: 'social',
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
                    validation: rule => rule.required(),
                }),
            ],
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'github',
            title: 'Github',
            type: 'string',
            group: 'social',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'presentation',
            title: 'Presentation',
            type: 'internationalizedArrayBlock',
            group: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'researchInterests',
            title: 'Research interests',
            type: 'internationalizedArrayText',
            group: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'languages',
            title: 'Languages',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    defineField({
                        name: 'language',
                        title: 'Language',
                        type: 'internationalizedArrayString',
                    }),
                    defineField({
                        name: 'level',
                        title: 'Level',
                        type: 'internationalizedArrayString',
                    }),
                ],
                preview: {
                    select: {
                        title: 'language[0].value',
                        subtitle: 'level[0].value',
                    },
                },
            }],
            group: 'personal',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'name',
        },
    },
});
