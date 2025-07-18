import { CustomValidator, defineField, defineType } from 'sanity';
import linkList from './linkList';
import { nameVariants } from '../../project.config';
import { Thesis } from '../sanity.types';
import { validations } from '../internationalizedArray';

const defenseDateDependant: CustomValidator = (
    value,
    { parent },
) => value !== undefined || !(parent as Thesis['defense']).date || 'Required field';

const studentDependant: CustomValidator = (
    value,
    { document },
) => value !== undefined || !document?.student || 'Required field';

export const thesisLinkList = linkList('thesis');

export const thesis = defineType({
    type: 'document',
    name: 'thesis',
    title: 'Theses',
    fields: [
        defineField({
            name: 'title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'abstract',
            type: 'internationalizedArrayTechText',
            validation: rule => rule
                .required()
                .custom<Thesis['abstract']>(validations.required),
        }),
        defineField({
            name: 'type',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: 'PhD', value: 'phd' },
                    { title: 'Master', value: 'msc' },
                    { title: 'Bachelor', value: 'bsc' },
                ],
                layout: 'grid',
            },
            validation: rule => rule.required().custom(
                (value, { document }) => !document?.student || value?.length === 1 || 'The project must be of a single type.',
            ),
        }),
        defineField({
            name: 'programme',
            type: 'string',
        }),
        defineField({
            name: 'supervisors',
            type: 'array',
            of: [{ type: 'string' }],
            initialValue: [nameVariants.doctorName],
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'student',
            type: 'string',
        }),
        defineField({
            name: 'university',
            type: 'reference',
            to: [{ type: 'institution' }],
            validation: rule => rule.custom(studentDependant),
            hidden: ({ document }) => document?.student === undefined,
        }),
        defineField({
            name: 'links',
            title: 'Links',
            type: 'thesisLinkList',
        }),
        defineField({
            name: 'defense',
            type: 'object',
            fieldsets: [{
                name: 'score',
                options: {
                    columns: 2,
                },
            }],
            fields: [
                defineField({
                    name: 'date',
                    type: 'date',
                }),
                defineField({
                    name: 'committee',
                    type: 'array',
                    of: [{ type: 'string' }],
                    validation: rule => rule.custom(defenseDateDependant),
                    hidden: ({ parent }) => parent?.date === undefined,
                }),
                defineField({
                    name: 'score',
                    type: 'number',
                    validation: rule => rule.custom(defenseDateDependant).precision(2).min(0).max(10),
                    hidden: ({ parent }) => parent?.date === undefined,
                    fieldset: 'score',
                }),
                defineField({
                    name: 'cumlaude',
                    title: 'Cum Laude',
                    type: 'boolean',
                    validation: rule => rule.custom(defenseDateDependant),
                    hidden: ({ parent }) => parent?.date === undefined,
                    fieldset: 'score',
                }),
            ],
            validation: rule => rule.required(),
            hidden: ({ document }) => document?.student === undefined,
            preview: {
                select: {
                    title: 'date',
                    subtitle: 'score',
                },
            },
        }),
    ],
    validation: rule => rule.custom((document: Thesis | undefined) => {
        if (!document) return true;

        return document.supervisors.some(supervisor => supervisor === nameVariants.doctorName)
            || 'Required Cristian\'s doctor name as either supervisor or co-supervisor.';
    }),
    preview: {
        select: {
            title: 'title',
            subtitle: 'defense.date',
        },
    },
});
