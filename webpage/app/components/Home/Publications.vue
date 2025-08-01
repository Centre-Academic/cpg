<script setup lang="ts">
const n = 3;
const store = usePublicationsStore();
await callOnce('homePublications', () => store.fetchPublications(n));
const { publications } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection v-if="!!publications" name="publications">
        <div class="flex flex-col gap-4">
            <SectionsPublicationsItem
                v-for="(publication, index) in publications?.slice(0, n)"
                :key="index"
                v-bind="publication"
            />
        </div>
    </HomeSharedSection>
</template>
