import { defineField, defineType } from 'sanity';
import { validations } from '../internationalizedArray';
import { Value } from 'sanity-plugin-internationalized-array';
import { Talk } from '../sanity.types';
import { ValidationContext } from 'sanity';

function checkOnline(field: Value[], { document }: ValidationContext) {
    return (document?.location as Talk['location']).online
        || [
            validations.required,
            validations.greaterThan,
        ].map(fn => fn(field))
        .filter(res => typeof res === 'string')
        .map(message => ({ message }));
}

export default defineType({
    type: 'document',
    name: 'talk',
    title: 'Scientific dissemination',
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
            deprecated: { reason: 'Moving to type Organiser' },
        }),
        defineField({
            name: 'organiser',
            title: 'Organiser',
            type: 'reference',
            to: [{ type: 'institution' }],
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'object',
            fields: [
                defineField({
                    name: 'online',
                    title: 'Online',
                    type: 'boolean',
                    validation: rule => rule.required(),
                }),
                defineField({
                    name: 'city',
                    title: 'City',
                    type: 'internationalizedArrayString',
                    validation: rule => rule.required().custom<Talk['location']['city']>(checkOnline),
                    hidden: ({ parent }: { parent: Talk['location'] }) => parent?.online,
                }),
                defineField({
                    name: 'country',
                    title: 'Country',
                    type: 'internationalizedArrayString',
                    validation: rule => rule.required().custom<Talk['location']['country']>(checkOnline),
                    hidden: ({ parent }: { parent: Talk['location'] }) => parent?.online,
                }),
            ],
            validation: rule => rule.required(),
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
            subtitle: `${location.online ? 'Online' : [location.city[0].value, location.country[0].value].join(', ')} (${date})`,
        }),
    },
});
