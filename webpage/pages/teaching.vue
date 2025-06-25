<script setup lang="ts">
import type { NameVariants, Course, AcademicYears } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

defineI18nRoute({
    paths: {
        en: '/teaching',
        ca: '/docencia',
        // es: '/docencia',
    },
});

const { t, locale } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

useSeoMeta({
    title: `${t(`section.teaching.title`)} - ${nameVariants.value.full}`,
});

const { data: courses } = await useSanityQuery<Course[]>(groq`*[_type == 'teaching'] | order(academicYear desc, semester asc) {
    academicYear,
    semester,
    'subject': subject[_key == $languageCode][0].value,
    'degree': degree[_key == $languageCode][0].value,
    school->{
        name,
        acronym,
        'fullName': name + select(defined(acronym) => ' (' + acronym + ')', ''),
    },
    'description': description[_key == $languageCode][0].value,
}`, {
    languageCode: locale,
}, {
    transform: (input) => input.map(course => ({
        ...course,
        plainText: [
            course.academicYear,
            course.subject,
            course.degree,
            course.school.name,
            course.school.acronym,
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

    const groupedByYearAndSemester: AcademicYears = Object.entries(groupedByYear).map(
        ([academicYear, yearCourses]) => [
            parseInt(academicYear),
            Object.groupBy(yearCourses || [], ({ semester }) => semester),
        ],
        [],
    );

    return groupedByYearAndSemester.sort(([yearA], [yearB]) => (yearB as number) - (yearA as number));
});
</script>

<template>
    <UContainer class="flex flex-col gap-4 sm:w-[90%] lg:w-[70%]">
        <UInput v-model="filter" class="self-center md:self-end w-full md:w-50" :placeholder="t('message.filter')" />

        <TeachingGrid :courses="groupedCourses" />
    </UContainer>
</template>
