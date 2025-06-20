import { defineField } from 'sanity';

export const languages = [
    { id: 'en', title: 'English' },
    { id: 'ca', title: 'Català' },
];

export const defaultLanguages = ['en'];

export const fieldTypes = [
    'string',
    'text',
    defineField({
        name: 'techText',
        type: 'techText',
    }),
];
