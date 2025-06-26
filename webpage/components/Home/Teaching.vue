<script setup lang="ts">
import type { Course, AcademicYears } from '~/app.types';
import isBetween from 'dayjs/plugin/isBetween';

const { locale } = useI18n();
const localePath = useLocalePath();
const dayjs = useDayjs();

dayjs.extend(isBetween);

const { data: courses } = await useSanityQuery<Course[]>(groq`*[
    _type == 'teaching'
    && dateTime(array::join([academicYear, '-09-01T00:00:00Z'], '')) < dateTime(now())
    && dateTime(array::join([academicYear + 1, '-08-31T00:00:00Z'], '')) > dateTime(now())
] | order(semester asc) {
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
});

const groupedBySemester = computed<AcademicYears>(() => {
    return courses.value && courses.value.length > 0
        ? [[courses.value[0].academicYear, Object.groupBy(courses.value, ({ semester }) => semester)]]
        : [];
});
</script>

<template>
    <HomeSharedSection name="teaching">
        <SectionsTeachingGrid v-if="groupedBySemester.length > 0" :courses="groupedBySemester" :isHome="true" />
        <UCard
            v-else
            :ui="{
                root: 'ring-transparent shadow-md shadow-primary-400',
                body: 'flex flex-col gap-3 sm:p-4 text-center',
            }"
        >
            <i18n-t keypath="message.noActiveCourses" tag="div">
                <template v-slot:link>
                    <ULink :to="localePath('teaching')" class="cursor-pointer">{{ $t('message.allCourses') }}</ULink>
                </template>
            </i18n-t>
        </UCard>
    </HomeSharedSection>
</template>
