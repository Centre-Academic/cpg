import { defineField, defineType } from 'sanity';
import { validations } from '../internationalizedArray';
import { StaticContent } from '../sanity.types';

import { BlockContentIcon } from '@sanity/icons/BlockContent'

export const staticContent = defineType({
  type: 'document',
  name: 'staticContent',
  icon: BlockContentIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'slug',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'text',
      type: 'internationalizedArrayNeutralText',
      validation: rule => rule
        .required()
        .custom<StaticContent['text']>(validations.required),
    }),
  ],
  preview: {
    select: {
      title: 'name.current',
    },
  },
});
