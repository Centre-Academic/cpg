<script setup lang="ts">
import type { Section, NameVariants, Publication } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

const SECTION: Section = 'publications';

defineI18nRoute({
    paths: {
        en: '/publications',
        ca: '/publicacions',
        // es: '/publicaciones',
    },
});

const { t } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');
const section = useState<Section>('section');

onMounted(() => {
    section.value = SECTION;
});

useSeoMeta({
    title: `${t(`section.${SECTION}.title`)} - ${nameVariants.value.full}`,
});

const { data: publications } = await useSanityQuery<Publication[]>(groq`*[_type == 'publication'] | order(date desc) {
    title,
    abstract,
    authors,
    date,
    type,
    links,
}`, {}, {
    transform: (input) => input.map(publication => ({
        ...publication,
        plainText: [
            publication.title,
            toPlainText(publication.abstract),
            publication.authors.join(' '),
            publication.date,
            publication.type,
        ].join(' '),
    })),
});

const filter = ref('');
const filteredPublications = computed(() => {
    if (!filter.value) return publications.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return publications.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <SharedSection v-model="filter">
        <div class="flex flex-col gap-4">
            <SectionsPublicationsItem
                v-for="(publication, index) in filteredPublications"
                :key="index"
                v-bind="publication"
            />
        </div>
    </SharedSection>
</template>
