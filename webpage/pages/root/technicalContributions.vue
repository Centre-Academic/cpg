<script setup lang="ts">
import type { Section, NameVariants, TechnicalContribution } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

const SECTION: Section = 'technicalContributions';

defineI18nRoute({
    paths: {
        en: '/technical-contributions',
        ca: '/contribucions-tecniques',
        // es: '/contribuciones-tecnicas',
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

const { data: technicalContributions } = await useSanityQuery<TechnicalContribution[]>(groq`*[_type == 'contribution'] | order(date desc) {
    title,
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
