<script setup lang="ts">
import type { Section, TechnicalContribution } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

useState<Section>('section').value = 'technicalContributions';

defineI18nRoute({
    paths: {
        en: '/technical-contributions',
        ca: '/contribucions-tecniques',
    },
});
const { locale } = useI18n();

const { data: technicalContributions } = await useSanityQuery<TechnicalContribution[]>(groq`*[_type == 'technicalContribution'] | order(date desc) {
    title,
    language,
    'description': description[_key == $languageCode][0].value,
    url,
}`, {
    languageCode: locale,
}, {
    transform: (input) => input.map(tc => ({
        ...tc,
        plainText: [
            tc.title,
            toPlainText(tc.description),
        ].join(' '),
    })),
});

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
