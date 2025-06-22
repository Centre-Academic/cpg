<script setup lang="ts">
import type { TechnicalContribution } from '~/app.types';

const localePath = useLocalePath();
const { t, locale } = useI18n();

const { data: technicalContributions } = await useSanityQuery<TechnicalContribution[]>(groq`*[_type == 'contribution'] | order(date desc) {
    title,
    'description': description[_key == $languageCode][0].value,
    url,
}`, {
    languageCode: locale,
});
</script>

<template>
    <div
        class="w-full md:w-[70%] flex flex-col gap-3"
        v-motion
        :initial="{
            opacity: 0,
            y: 10,
        }"
        :visible="{
            opacity: 1,
            transition: {
                delay: 200,
            }
        }"
    >
        <div class="text-center">{{ t('section.technicalContributions.title') }}</div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            <TechnicalContributionCard
                v-for="(technicalContribution, index) in technicalContributions"
                :key="index"
                v-bind="technicalContribution"
            />
        </div>

        <UButton
            :label="t('message.viewAll', { section: 'section.technicalContributions.name' })"
            trailing-icon="lucide:chevrons-right"
            variant="link"
            class="place-self-end"
            :to="localePath('technicalContributions')"
        />
    </div>
</template>