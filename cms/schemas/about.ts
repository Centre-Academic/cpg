import { defineField, defineType } from 'sanity';

export const about = defineType({
    type: 'document',
    name: 'about',
    title: 'About',
    fieldsets: [
        { name: 'personal', title: 'Personal' },
        { name: 'contact', title: 'Contact' },
        { name: 'social', title: 'Social' },
    ],
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'surname',
            title: 'Surname',
            type: 'string',
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'title',
            title: 'Title',
            type: 'internationalizedArrayString',
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'birthYear',
            title: 'Birth year',
            type: 'string',
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'object',
            fieldset: 'contact',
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
            fieldset: 'contact',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            fieldset: 'contact',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'orcid',
            title: 'Orcid',
            type: 'string',
            fieldset: 'social',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'scholar',
            title: 'Scholar',
            type: 'url',
            fieldset: 'social',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'github',
            title: 'Github',
            type: 'string',
            fieldset: 'social',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'twitter',
            title: 'Twitter',
            type: 'string',
            fieldset: 'social',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'presentation',
            title: 'Presentation',
            type: 'internationalizedArrayTechText',
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'researchInterests',
            title: 'Research interests',
            type: 'internationalizedArrayText',
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'languagesLevel',
            title: 'Languages level',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    defineField({
                        name: 'language',
                        title: 'Language',
                        type: 'string',
                        validation: rule => rule.required(),
                    }),
                    defineField({
                        name: 'level',
                        title: 'Level',
                        type: 'string',
                        validation: rule => rule.required(),
                    }),
                ],
                preview: {
                    select: {
                        title: 'language',
                        subtitle: 'level',
                    },
                },
            }],
            fieldset: 'personal',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'name',
        },
    },
});
