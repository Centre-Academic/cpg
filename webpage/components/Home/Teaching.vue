<script setup lang="ts">
import type { NameVariants, Course, AcademicYears } from '~/app.types';
import isBetween from 'dayjs/plugin/isBetween';

const { t, locale } = useI18n();
const localePath = useLocalePath();
const dayjs = useDayjs();

dayjs.extend(isBetween);

const nameVariants = useState<NameVariants>('nameVariants');

useSeoMeta({
    title: `${t(`section.teaching.title`)} - ${nameVariants.value.full}`,
});

const { data: courses, status } = await useSanityQuery<Course[]>(groq`*[
    _type == 'teaching'
    && dateTime(array::join([academicYear, '-07-01T00:00:00Z'], '')) < dateTime(now())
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

const groupedBySemester = computed<AcademicYears>(() => status.value === 'success' && courses.value
    ? [[courses.value[0].academicYear, Object.groupBy(courses.value, ({ semester }) => semester)]]
    : []);
</script>

<template>
    <div
        class="w-full md:w-[70%] flex flex-col gap-3"
        v-motion
        :initial="{
            opacity: 0,
            y: 10,
        }"
        :visible="{
            opacity: 1,
            transition: {
                delay: 200,
            }
        }"
    >
        <div class="text-center">{{ t('section.teaching.title') }}</div>

        <TeachingGrid v-if="!!groupedBySemester" :courses="groupedBySemester" :isHome="true" />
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

        <UButton
            v-if="!!groupedBySemester"
            :label="t('message.viewAll', { elements: t('message.courses') }, 2)"
            trailing-icon="lucide:chevrons-right"
            variant="link"
            class="place-self-end"
            :to="localePath('teaching')"
        />
    </div>
</template>
