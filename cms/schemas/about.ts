import { defineField, defineType } from 'sanity';
import { languages } from '../internationalizedArray';

export const about = defineType({
    type: 'document',
    name: 'about',
    title: 'About',
    groups: [
        { name: 'web' },
        { name: 'cv' },
    ],
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            group: 'cv',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'presentation',
            title: 'Presentation',
            type: 'techText',
            group: 'cv',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'overview',
            title: 'Overview',
            type: 'techText',
            group: 'web',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'researchInterests',
            title: 'Research interests',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags',
            },
            group: 'cv',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'languageCode',
            title: 'Language code',
            type: 'string',
            options: {
                list: languages.map(l => ({
                    title: l.id,
                    value: l.id,
                })),
            },
            validation: rule => rule.required(),
            readOnly: true,
        }),
    ],
    preview: {
        select: {
            title: 'languageCode',
        },
    },
});
