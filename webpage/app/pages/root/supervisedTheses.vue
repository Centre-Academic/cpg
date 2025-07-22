<script setup lang="ts">
useState<Section>('section').value = 'supervisedTheses';

defineI18nRoute({
    paths: {
        en: '/supervised-theses',
        ca: '/tesis-supervisades',
    },
});

const store = useSupervisedThesesStore();
await callOnce('supervisedTheses', () => store.fetchSupervisedTheses());
const { supervisedTheses } = storeToRefs(store);

const filter = ref('');
const filteredSupervisedTheses = computed(() => {
    if (!filter.value) return supervisedTheses.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return supervisedTheses.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <SharedSection v-model="filter">
        <div class="flex flex-col gap-4">
            <SectionsSupervisedThesesItem
                v-for="(supervisedThesis, index) in filteredSupervisedTheses"
                :key="index"
                v-bind="supervisedThesis"
            />
        </div>
    </SharedSection>
</template>
