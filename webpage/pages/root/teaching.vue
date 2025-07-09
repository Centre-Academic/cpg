<script setup lang="ts">
import type { Section, Course, AcademicYears } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

useState<Section>('section').value = 'teaching';

defineI18nRoute({
    paths: {
        en: '/teaching',
        ca: '/docencia',
    },
});

const { locale } = useI18n();

const { data: courses } = await useSanityQuery<Course[]>(groq`*[_type == 'teaching'] | order(academicYear desc, hours desc) {
    academicYear,
    semester,
    'subject': subject[_key == $languageCode][0].value,
    'programme': programme[_key == $languageCode][0].value,
    'school': school->name + select(defined(school->acronym) => ' (' + school->acronym + ')', ''),
    'description': description[_key == $languageCode][0].value,
}`, {
    languageCode: locale,
}, {
    transform: (input) => input.map(course => ({
        ...course,
        plainText: [
            course.academicYear,
            course.subject,
            course.programme,
            course.school,
            course.description ? toPlainText(course.description) : '',
        ].join(' '),
    })),
});

const filter = ref('');
const filteredCourses = computed(() => {
    if (!filter.value) return courses.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return courses.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});

const groupedCourses = computed(() => {
    const groupedByYear = Object.groupBy(filteredCourses.value || [], ({ academicYear }) => academicYear);

    const groupedByYearAndSemester: AcademicYears = Object.entries(groupedByYear)
        .map(([academicYear, yearCourses]) => [
            parseInt(academicYear),
            Object.groupBy(yearCourses || [], ({ semester }) => semester),
        ]);

    return groupedByYearAndSemester.sort(([yearA], [yearB]) => (yearB as number) - (yearA as number));
});
</script>

<template>
    <SharedSection v-model="filter">
        <SectionsTeachingGrid :courses="groupedCourses" />
    </SharedSection>
</template>
