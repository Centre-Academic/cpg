import { defineField } from 'sanity';

export const languages = [
    { id: 'en-GB', title: 'English' },
    { id: 'ca-ES', title: 'Català' },
];

export const defaultLanguages = ['en-GB'];

export const fieldTypes = [
    'string',
    'text',
    defineField({
        name: 'techText',
        type: 'techText',
    }),
];
