<script setup lang="ts">
const n = 5;
const store = useTalksStore();
await callOnce('homeTalks', () => store.fetchTalks(n));
const { talks } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection v-if="!!talks" name="scientificDissemination">
        <SectionsScientificDisseminationItemList v-if="!!talks" :talks="talks.slice(0, n)" />
    </HomeSharedSection>
</template>
