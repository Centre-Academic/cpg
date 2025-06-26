<script setup lang="ts">
import type { AcademicYears } from '~/app.types';
import isBetween from 'dayjs/plugin/isBetween';

defineProps<{
    courses: AcademicYears;
    isHome?: boolean;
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
            v-for="([academicYear, yearCourses], index) in courses"
            :key="index"
            class="flex flex-col gap-2"
        >
            <div class="border-b border-b-primary-400 text-primary-500 font-stretch-expanded font-medium text-lg" :class="isHome && 'hidden'">
                {{
                    isCurrentAcademicYear(academicYear)
                        ? t('message.currently')
                        : fullAcademicYear(academicYear)
                }}
            </div>
            <div class="grid md:grid-cols-2 grid-cols-1 gap-2">
                <div
                    v-for="(semesterCourses, index) in [yearCourses[1], yearCourses[2]]"
                    :key="index"
                    class="flex flex-col gap-2"
                >
                    <div
                        class="place-self-center text-primary-500 font-stretch-condensed"
                        :class="[
                            !semesterCourses && 'hidden',
                            !semesterCourses && isHome && 'md:block',
                        ]"
                    >
                        {{ t('message.nthSemester', index + 1 ) }}
                    </div>
                    <SectionsTeachingItem
                        v-for="(course, index) in semesterCourses"
                        :key="index"
                        v-bind="course"
                    />
                </div>
            </div>
        </div>
    </div>
</template>
