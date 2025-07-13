<script setup lang="ts">
import type { TechnicalContribution } from '~/app.types';

const { locale } = useI18n();

const { data: technicalContributions } = await useSanityQuery<TechnicalContribution[]>(groq`*[_type == 'technicalContribution'] | order(date desc) {
    title,
    language,
    'description': description[_key == $languageCode][0].value,
    url,
}`, {
    languageCode: locale,
});
</script>

<template>
    <HomeSharedSection name="technicalContributions">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            <SectionsTechnicalContributionsItem
                v-for="(technicalContribution, index) in technicalContributions"
                :key="index"
                v-bind="technicalContribution"
            />
        </div>
    </HomeSharedSection>
</template>