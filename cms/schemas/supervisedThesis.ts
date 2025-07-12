import { defineField, defineType } from 'sanity';
import linkList from './linkList';
import { nameVariants } from '../../project.config';
import { SupervisedThesis } from '../sanity.types';
import { validations } from '../internationalizedArray';

export const supervisedThesisLinkList = linkList('supervisedThesis');

export const supervisedThesis = defineType({
    type: 'document',
    name: 'supervisedThesis',
    title: 'Supervised theses',
    fieldsets: [{
        name: 'score',
        options: {
            columns: 2,
        },
    }],
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'abstract',
            title: 'Abstract',
            type: 'internationalizedArrayTechText',
            validation: rule => rule
                .required()
                .custom<SupervisedThesis['abstract']>(validations.required),
        }),
        defineField({
            name: 'student',
            title: 'Student',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'programme',
            title: 'Programme',
            type: 'string',
        }),
        defineField({
            name: 'supervisors',
            title: 'Supervisors',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                sortable: false,
                layout: 'tags',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'cosupervisors',
            title: 'Co-supervisors',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                sortable: false,
                layout: 'tags',
            },
        }),
        defineField({
            name: 'committee',
            title: 'Committee',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                sortable: false,
                layout: 'tags',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'defenseDate',
            title: 'Defense date',
            type: 'date',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'score',
            title: 'Score',
            type: 'number',
            validation: rule => rule.required().precision(2).min(0).max(10),
            fieldset: 'score',
        }),
        defineField({
            name: 'cumlaude',
            title: 'Cum Laude',
            type: 'boolean',
            initialValue: false,
            validation: rule => rule.required(),
            fieldset: 'score',
        }),
        defineField({
            name: 'links',
            title: 'Links',
            type: 'supervisedThesisLinkList',
        }),
        defineField({
            name: 'university',
            title: 'University',
            type: 'reference',
            to: [{ type: 'institution' }],
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: [
                    { title: 'PhD', value: 'phd' },
                    { title: 'Master', value: 'msc' },
                    { title: 'Bachelor', value: 'bsc' },
                ],
                layout: 'radio',
                direction: 'horizontal',
            },
            validation: rule => rule.required(),
        }),
    ],
    validation: rule => rule.custom((document: SupervisedThesis | undefined) => {
        if (!document) return true;

        const {
            supervisors,
            cosupervisors = [],
        } = document;

        return [...supervisors, ...cosupervisors].some(supervisor => supervisor === nameVariants.doctorName)
            || 'Required Cristian\'s doctor name as either supervisor or co-supervisor.';
    }),
    preview: {
        select: {
            title: 'title',
            defenseDate: 'defenseDate',
        },
        prepare: ({ title, defenseDate }) => ({
            title,
            subtitle: defenseDate,
        }),
    },
});
