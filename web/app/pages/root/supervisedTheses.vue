<script setup lang="ts">
useState<string>('page').value = 'supervisedTheses';
useState<Section>('section').value = 'supervisedTheses';

defineI18nRoute({
    paths: {
        en: '/supervised-theses',
        ca: '/tesis-supervisades',
    },
});

const { data: supervisedTheses } = await useFetchContent<SupervisedThesis[]>(
    getContentQuery('supervisedThesis'),
    {},
    {
        transform: (response) => ({
          ...response,
          data: contentToPlain<SupervisedThesis>(response.data || [], ['title', 'abstract', 'defenseDate', 'supervisors', 'university', 'degree']),
        }),
    },
);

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
