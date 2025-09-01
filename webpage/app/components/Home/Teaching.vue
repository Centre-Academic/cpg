<script setup lang="ts">
const localePath = useLocalePath();
const tenant = useState<Tenant>('tenant');

const { data: courses } = await useFetchContent<Course[]>(getContentQuery('teaching', {
    filter: groq`
        && dateTime(array::join([academicYear, '-09-01T00:00:00Z'], '')) < dateTime(now())
        && dateTime(array::join([academicYear + 1, '-08-31T00:00:00Z'], '')) > dateTime(now())`,
    order: groq`semester asc, hours desc`,
}));
</script>

<template>
    <HomeSharedSection v-if="!!courses" name="teaching">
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
            <i18n-t keypath="message.noActiveCourses" tag="div" scope="global">
                <template #link>
                    <ULink :to="localePath(`${tenant}-teaching`)" class="cursor-pointer">{{ $t('message.allCourses') }}</ULink>
                </template>
            </i18n-t>
        </UCard>
    </HomeSharedSection>
</template>
