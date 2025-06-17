import { defineField, defineType } from 'sanity';
import { Card, Text } from '@sanity/ui'

export default defineType({
    type: 'document',
    name: 'teaching',
    title: 'Teaching experience',
    fields: [
        defineField({
            name: 'academicYear',
            title: 'Academic year',
            type: 'date',
            options: {
                dateFormat: 'YYYY',
            },
            components: {
                field: (props) => (
                    <>
                        {props.renderDefault(props)}
                        <Card paddingTop={3}>
                            <Text size={1} muted>({props.value?.substring(0, 4)} - {parseInt(props.value?.substring(0, 4) || '') + 1})</Text>
                        </Card>
                    </>
                ),
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'semester',
            title: 'Semester',
            type: 'string',
            options: {
                list: ['first', 'second'],
                layout: 'radio',
                direction: 'horizontal',
            },
            validation: rule => rule.required(),
        }),
        defineField({
            name: 'place',
            title: 'Place',
            type: 'internationalizedArrayString',
            validation: rule => rule.required(),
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
            subtitle: `${academicYear.substring(0, 4)} - ${parseInt(academicYear.substring(0, 4)) + 1} | ${semester} semester`,
        }),
    },
});
