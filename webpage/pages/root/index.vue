<script setup lang="ts">
import type { Section } from '~/app.types';

defineI18nRoute({
    paths: {
        en: '/',
        ca: '/',
    },
});

useState<Section>('section').value = 'home';

definePageMeta({
    layout: 'home',
});

provide('isHome', true);
</script>

<template>
    <UContainer class="flex flex-col gap-20 items-center">
        <HomePresentation />

        <HomePublications />

        <HomeTechnicalContributions />

        <HomeScientificDissemination />

        <HomeTeaching />
    </UContainer>
</template>

