import { defineField } from 'sanity';
import { InternationalizedArrayItem } from 'sanity-plugin-internationalized-array';

export const languages = [
  { id: 'en', title: 'English' },
  { id: 'ca', title: 'Català' },
];

export const defaultLanguages = ['en'];

export const fieldTypes = [
  'string',
  'text',
  defineField({
    name: 'neutralText',
    type: 'neutralText',
  }),
  defineField({
    name: 'techText',
    type: 'techText',
  }),
];

export const validations = {
  required: (field: InternationalizedArrayItem[]) => {
    const setLanguages = field?.map(({ language }) => language);
    const allLanguages = languages.map(({ id }) => id);

    setLanguages?.forEach(language => {
      allLanguages.splice(allLanguages.indexOf(language), 1);
    });

    return allLanguages.length === 0 || `Field required for all languages. Missing: ${allLanguages.join(', ')}.`;
  },
  greaterThan: (field: InternationalizedArrayItem[], limit: number = 0) => {
    const errorValues = field.map(({ language, value }) => value && (value as string).length > limit || language)
      .filter(res => typeof res === 'string');

    return errorValues.length === 0 || `Values length must be greater than ${limit}. Error values: ${errorValues.join(', ')}`;
  },
};
