<script setup lang="ts">
import type { TechnicalContribution } from '#shared/types/content';

defineProps<TechnicalContribution>();

const { t } = useI18n();
const { icons } = useAppConfig();

const technicalContributionIcons: Record<string, string> = {
    python: icons.logoPython,
    r: icons.logoR,
};
</script>

<template>
    <UCard
        :ui="{
            body: 'gap-1 h-full',
        }"
    >
        <div class="font-semibold">
            {{ title }}
        </div>

        <USeparator />

        <div class="flex-grow-1 text-sm">
            <SharedPortableText :text-block="description" format="tech" />
        </div>

        <UButton
            :title="t('message.viewSource', { language: capitalize(language) })"
            :icon="technicalContributionIcons[language]"
            variant="link"
            size="xl"
            :to="url"
            target="_blank"
            class="p-0 self-end"
        />
    </UCard>
</template>
