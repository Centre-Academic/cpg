import { defineField } from 'sanity';
import { Value } from 'sanity-plugin-internationalized-array';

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
    defineField({
        name: 'stringArray',
        type: 'array',
        of: [{ type: 'string' }],
        options: {
            sortable: false,
            layout: 'tags',
        },
    }),
];

export const validations = {
    required: (field: Value[]) => {
        const setLanguages = field?.map(({ _key }) => _key);
        const allLanguages = languages.map(({ id }) => id);

        setLanguages?.forEach(language => {
            allLanguages.splice(allLanguages.indexOf(language), 1);
        });

        return allLanguages.length === 0 || `Field required for all languages. Missing: ${allLanguages.join(', ')}.`;
    },
    greaterThan: (field: Value[], limit: number = 0) => {
        const errorValues = field.map(({ _key, value }) => value && (value as string).length > limit || _key)
            .filter(res => typeof res === 'string');

        return errorValues.length === 0 || `Values length must be greater than ${limit}. Error values: ${errorValues.join(', ')}`;
    },
};
