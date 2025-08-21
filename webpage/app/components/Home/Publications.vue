<script setup lang="ts">
const n = 3;

const { data: publications } = await useFetchContent<Publication[]>(
    getContentQuery('publication', {
        slice: groq`[0..${n - 1}]`,
    }),
);
</script>

<template>
    <HomeSharedSection v-if="!!publications" name="publications">
        <div class="flex flex-col gap-4">
            <SectionsPublicationsItem
                v-for="(publication, index) in publications"
                :key="index"
                v-bind="publication"
            />
        </div>
    </HomeSharedSection>
</template>
