<script setup lang="ts">
import type { Section, NameVariants, Talk } from '~/app.types';

const SECTION: Section = 'scientificDissemination';

defineI18nRoute({
    paths: {
        en: '/scientific-dissemination',
        ca: '/divulgacio-cientifica',
        // es: '/divulgacion-cientifica',
    },
});

const { t, locale } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');
const section = useState<Section>('section');

onMounted(() => {
    section.value = SECTION;
});

useSeoMeta({
    title: `${t(`section.${SECTION}.title`)} - ${nameVariants.value.full}`,
});

const { data: talks } = await useSanityQuery<Talk[]>(groq`*[_type == 'talk'] | order(date desc) {
    title,
    'location': select(
        location.online => $online,
        location.city[_key == $languageCode][0].value + ', ' + location.country[_key == $languageCode][0].value,
    ),
    date,
    event,
    'organiser': organiser->name + ' (' + organiser->acronym + ')',
    url,
}`, {
    languageCode: locale,
    online: t('message.online'),
}, {
    transform: (input) => input.map(talk => ({
        ...talk,
        plainText: [
            talk.title,
            talk.location,
            talk.date,
            talk.event,
            talk.organiser,
            talk.url,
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
    <SharedSection v-model="filter">
        <SectionsScientificDisseminationItemList v-if="!!filteredTalks" :talks="filteredTalks" />
    </SharedSection>
</template>
