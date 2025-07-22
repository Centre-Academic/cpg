<script setup lang="ts">
useState<Section>('section').value = 'teaching';

const store = useCoursesStore();
await callOnce('courses', () => store.fetchCourses());
const { courses } = storeToRefs(store);

defineI18nRoute({
    paths: {
        en: '/teaching',
        ca: '/docencia',
    },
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
