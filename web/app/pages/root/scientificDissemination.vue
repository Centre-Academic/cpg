<script setup lang="ts">
useState<string>('page').value = 'scientificDissemination';
useState<Section>('section').value = 'scientificDissemination';

defineI18nRoute({
    paths: {
        en: '/scientific-dissemination',
        ca: '/divulgacio-cientifica',
    },
});

const { t } = useI18n();

const { data: talks } = await useFetchContent<Talk[]>(
    getContentQuery('talk'),
    { online: t('message.online') },
    {
        transform: (response) => ({
          ...response,
          data: contentToPlain<Talk>(response.data || [], ['title', 'location', 'date', 'event', 'organiser', 'url']),
        }),
    },
);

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
