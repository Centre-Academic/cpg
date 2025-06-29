<script setup lang="ts">
import type { NameVariants, Talk } from '~/app.types';

defineI18nRoute({
    paths: {
        en: '/scientific-dissemination',
        ca: '/divulgacio-cientifica',
        // es: '/divulgacion-cientifica',
    },
});

const { t, locale } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

useSeoMeta({
    title: `${t(`section.dissemination.title`)} - ${nameVariants.value.full}`,
});

const { data: talks } = await useSanityQuery<Talk[]>(groq`*[_type == 'dissemination'] | order(start desc) {
    title,
    'location': location[_key == $languageCode][0].value,
    event,
    organization,
    start,
    end,
}`, {
    languageCode: locale,
}, {
    transform: (input) => input.map(talk => ({
        ...talk,
        plainText: [
            talk.title,
            talk.location,
            talk.event,
            talk.organization,
            talk.start,
            talk.end,
        ].join(' '),
    })),
});

const filter = ref('');
const filteredTalks = computed(() => {
    if (!filter.value) return talks.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return talks.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <UContainer class="flex flex-col gap-4 sm:w-[90%] lg:w-[70%]">
        <UInput v-model="filter" class="self-center md:self-end w-full md:w-50" :placeholder="t('message.filter')" />

        <SectionsScientificDisseminationItemList v-if="!!filteredTalks" :talks="filteredTalks" />
    </UContainer>
</template>
