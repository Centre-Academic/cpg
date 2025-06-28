import { defineField, defineType } from 'sanity';
import { Card, Text } from '@sanity/ui';

export default defineType({
    type: 'document',
    name: 'teaching',
    title: 'Teaching experience',
    fieldsets: [
        {
            name: 'course',
            options: { columns: 2 },
        },
        {
            name: 'subject',
            options: { columns: 2 },
        },
    ],
    groups: [
        {
            name: 'advanced',
        },
    ],
    fields: [
        defineField({
            name: 'academicYear',
            title: 'Academic year',
            type: 'number',
            components: {
                field: (props) => (
                    <>
                        {props.renderDefault(props)}
                        <Card paddingTop={3}>
                            <Text size={1} muted>({props.value} - {(props.value ?? 0) + 1})</Text>
                        </Card>
                    </>
                ),
            },
            fieldset: 'course',
            validation: rule => rule.required().positive().greaterThan(2000).lessThan(2070),
        }),
        defineField({
            name: 'semester',
            title: 'Semester',
            type: 'number',
            options: {
                list: [
                    { title: 'First', value: 1 },
                    { title: 'Second', value: 2 },
                ],
                layout: 'radio',
                direction: 'horizontal',
            },
            fieldset: 'course',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'place',
            title: 'Place',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
            deprecated: {
                reason: 'Use Degree and School instead',
            },
        }),
        defineField({
            name: 'subject',
            title: 'Subject',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'hours',
            title: 'Hours',
            type: 'number',
            validation: rule => rule.required().positive().precision(0),
        }),
        defineField({
            name: 'programme',
            title: 'Programme',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'school',
            title: 'School',
            type: 'reference',
            to: [{ type: 'institution' }],
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'internationalizedArrayTechText',
            group: 'advanced',
        }),
    ],
    preview: {
        select: {
            place: 'place',
            subject: 'subject',
            academicYear: 'academicYear',
            semester: 'semester',
        },
        prepare: ({ place, subject, academicYear, semester }) => ({
            title: `${subject[0].value} (${place[0].value})`,
            subtitle: `${academicYear} - ${academicYear + 1} | ${semester === 1 ? 'First' : 'Second'} semester`,
        }),
    },
});
