import { defineField, defineType } from 'sanity';
import { languages } from '../internationalizedArray';
import { Value } from 'sanity-plugin-internationalized-array';
import { Dissemination } from '../sanity.types';
import { ValidationContext } from 'sanity';

function requireInternationlizedArrayValue(field: Value[]) {
    const setLanguages = field?.map(({ _key }) => _key);
    const allLanguages = languages.map(({ id }) => id);

    setLanguages?.forEach(language => {
        allLanguages.splice(allLanguages.indexOf(language), 1);
    });

    return allLanguages.length === 0 || `Empty languages (${allLanguages.join(', ')}) for required field.`;
}

function checkOnline(field: Value[], { document }: ValidationContext) {
    return document?.online as boolean || requireInternationlizedArrayValue(field);
}

export default defineType({
    type: 'document',
    name: 'dissemination',
    title: 'Scientific dissemination',
    fieldsets: [
        { name: 'location' },
    ],
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'url',
            title: 'Url',
            type: 'url',
        }),
        defineField({
            name: 'event',
            title: 'Event',
            type: 'string',
        }),
        defineField({
            name: 'organization',
            title: 'Organization',
            type: 'string',
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
            deprecated: { reason: 'Use fieldset Location' },
        }),
        defineField({
            name: 'online',
            title: 'Online',
            type: 'boolean',
            validation: rule => rule.required(),
            fieldset: 'location',
        }),
        defineField({
            name: 'city',
            title: 'City',
            type: 'internationalizedArrayString',
            validation: rule => rule.required().custom<Dissemination['city']>(checkOnline),
            hidden: ({ document }) => document?.online as boolean,
            fieldset: 'location',
        }),
        defineField({
            name: 'country',
            title: 'Country',
            type: 'internationalizedArrayString',
            validation: rule => rule.required().custom<Dissemination['country']>(checkOnline),
            hidden: ({ document }) => document?.online as boolean,
            fieldset: 'location',
        }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'date',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: ['congress', 'seminar', 'workshop'],
                layout: 'radio',
                direction: 'horizontal',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'invited',
            title: 'Invited',
            type: 'boolean',
            validation: rule => rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            location: 'location',
            date: 'date',
        },
        prepare: ({ title, location, date }) => ({
            title,
            subtitle: `${location[0].value} (${date})`,
        }),
    },
});
