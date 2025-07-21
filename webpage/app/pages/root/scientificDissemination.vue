<script setup lang="ts">
useState<Section>('section').value = 'scientificDissemination';

defineI18nRoute({
    paths: {
        en: '/scientific-dissemination',
        ca: '/divulgacio-cientifica',
    },
});

const store = useTalksStore();
await callOnce('talks', () => store.fetchTalks());
const { talks } = storeToRefs(store);

const filter = ref('');
const filteredTalks = computed(() => {
    if (!filter.value) return talks.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return talks.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <SharedSection v-model="filter">
        <SectionsScientificDisseminationItemList v-if="!!filteredTalks" :talks="filteredTalks" />
    </SharedSection>
</template>
