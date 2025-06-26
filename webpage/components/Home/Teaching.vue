<script setup lang="ts">
import type { Course } from '~/app.types';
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
</script>

<template>
    <HomeSharedSection name="teaching">
        <div
            v-if="courses && courses.length > 0"
            class="flex flex-col gap-4"
        >
            <SectionsTeachingItem
                v-for="(course, index) in courses"
                :key="index"
                v-bind="course"
            />
        </div>
        <UCard
            v-else
            :ui="{
                body: 'text-center',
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
