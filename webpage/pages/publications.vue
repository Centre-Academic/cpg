<script setup lang="ts">
import type { NameVariants, Publication } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

defineI18nRoute({
    paths: {
        en: '/publications',
        ca: '/publicacions',
        // es: '/publicaciones',
    },
});

const { t } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

useSeoMeta({
    title: `${t(`section.publications.title`)} - ${nameVariants.value.full}`,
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
    <UContainer class="flex flex-col gap-4 sm:w-[90%] lg:w-[70%]">
        <UInput v-model="filter" class="self-center md:self-end w-full md:w-50" :placeholder="t('message.filter')" />

        <div class="flex flex-col gap-4">
            <SectionsPublicationsItem
                v-for="(publication, index) in filteredPublications"
                :key="index"
                v-bind="publication"
            />
        </div>
    </UContainer>
</template>
