<script setup lang="ts">
import type { Section } from '~/app.types';

defineI18nRoute({
    paths: {
        en: '/',
        ca: '/',
    },
});

useState<Section>('section').value = 'home';
</script>

<template>
    <UContainer class="flex flex-col gap-20 items-center">
        <HomePresentation />

        <HomePublications />

        <HomeTechnicalContributions />

        <HomeScientificDissemination />

        <HomeSupervisedTheses />

        <HomeTeaching />
    </UContainer>
</template>

