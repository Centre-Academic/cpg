<script setup lang="ts">
const localePath = useLocalePath();

const store = useCoursesStore();
await callOnce('currentCourses', () => store.fetchCourses('currently'));
const { courses } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection name="teaching" v-if="!!courses">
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
