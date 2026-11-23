import { defineField, defineType } from 'sanity';
import { CodeBlockIcon } from '@sanity/icons/CodeBlock';

export const technicalContribution = defineType({
  type: 'document',
  name: 'technicalContribution',
  title: 'Technical contributions',
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      options: {
        list: ['python', 'r'],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'internationalizedArrayTechText',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Url',
      type: 'url',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: rule => rule.required(),
    }),
  ],
});
