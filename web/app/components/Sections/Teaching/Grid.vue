<script setup lang="ts">
import isBetween from 'dayjs/plugin/isBetween';

defineProps<{
    courses: AcademicYears;
}>();

const dayjs = useDayjs();
const { t } = useI18n();

dayjs.extend(isBetween);

const specialChars = {
    thinSpace: '\u2009',
    enDash: '\u2013',
};

const fullAcademicYear = (academicYear: number): string => `${ academicYear }${ specialChars.thinSpace }${ specialChars.enDash }${ specialChars.thinSpace }${ academicYear + 1 }`;

const isCurrentAcademicYear = (academicYear: number): boolean => dayjs().isBetween(`${academicYear}-09-01`, `${academicYear + 1}-08-31`);
</script>

<template>
    <div class="flex flex-col gap-20">
        <div
            v-for="([academicYear, yearCourses]) in courses"
            :key="academicYear"
            class="flex flex-col gap-2"
        >
            <div class="border-b border-b-primary-400 text-primary-500 font-stretch-expanded font-medium text-lg">
                {{
                    isCurrentAcademicYear(academicYear)
                        ? t('message.currently')
                        : fullAcademicYear(academicYear)
                }}
            </div>
            <div class="grid md:grid-cols-2 grid-cols-1 gap-2">
                <div
                    v-for="(semesterCourses, semesterIndex) in [yearCourses[1], yearCourses[2]]"
                    :key="semesterIndex"
                    class="flex flex-col gap-2"
                >
                    <div
                        class="place-self-center text-primary-500 font-stretch-condensed"
                        :class="!semesterCourses && 'hidden'"
                    >
                        {{ t('message.nthSemester', semesterIndex + 1 ) }}
                    </div>
                    <SectionsTeachingItem
                        v-for="(course, courseIndex) in semesterCourses"
                        :key="courseIndex"
                        v-bind="course"
                    />
                </div>
            </div>
        </div>
    </div>
</template>
