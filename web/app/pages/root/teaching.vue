<script setup lang="ts">
useState<string>('page').value = 'teaching';
useState<Section>('section').value = 'teaching';

defineI18nRoute({
    paths: {
        en: '/teaching',
        ca: '/docencia',
    },
});

const { data: courses } = await useFetchContent<Course[]>(
    getContentQuery('teaching', {
        order: groq`academicYear desc, hours desc`,
    }),
    {},
    {
        transform: (response) => ({
          ...response,
          data: contentToPlain<Course>(response.data || [], ['academicYear', 'subject', 'programme', 'school', 'description']),
        }),
    },
);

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
