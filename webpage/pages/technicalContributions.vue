<script setup lang="ts">
import type { NameVariants, TechnicalContribution } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

defineI18nRoute({
    paths: {
        en: '/technical-contributions',
        ca: '/contribucions-tecniques',
        // es: '/contribuciones-tecnicas',
    },
});
const { t, locale } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

useSeoMeta({
    title: `${t(`section.technicalContributions.title`)} - ${nameVariants.value.full}`,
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
    <UContainer class="flex flex-col gap-4 sm:w-[90%] md:w-[70%]">
        <UInput v-model="filter" class="self-center sm:self-end w-full max-w-90 sm:w-50" :placeholder="t('message.filter')" />
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            <SectionsTechnicalContributionsItem
                v-for="(technicalContribution, index) in filteredTechnicalContributions"
                :key="index"
                v-bind="technicalContribution"
            />
        </div>
    </UContainer>
</template>
