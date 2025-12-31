<script setup lang="ts">
useState<string>('page').value = 'technicalContributions';
useState<Section>('section').value = 'technicalContributions';

defineI18nRoute({
    paths: {
        en: '/technical-contributions',
        ca: '/contribucions-tecniques',
    },
});

const { data: technicalContributions } = await useFetchContent<TechnicalContribution[]>(
  getContentQuery('technicalContribution'),
  {},
  {
    transform: (response) => ({
      ...response,
      data: contentToPlain<TechnicalContribution>(response.data || [], ['title', 'description']),
    }),
  },
);

const filter = ref('');
const filteredTechnicalContributions = computed(() => {
    if (!filter.value) return technicalContributions.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return technicalContributions.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <SharedSection v-model="filter">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            <SectionsTechnicalContributionsItem
                v-for="(technicalContribution, index) in filteredTechnicalContributions"
                :key="index"
                v-bind="technicalContribution"
            />
        </div>
    </SharedSection>
</template>
