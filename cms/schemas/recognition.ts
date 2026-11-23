import { defineField, defineType } from 'sanity';
import { DiamondIcon } from '@sanity/icons/Diamond';

export const recognition = defineType({
  type: 'document',
  name: 'recognition',
  title: 'Recognitions',
  icon: DiamondIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'organisation',
      title: 'Organisation',
      type: 'reference',
      to: [{ type: 'institution' }],
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: rule => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
    },
    prepare: ({ title, date }) => ({
      title,
      subtitle: `${date}`,
    }),
  },
});
