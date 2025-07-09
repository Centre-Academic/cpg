<script setup lang="ts">
defineI18nRoute({
    paths: {
        en: '/',
        ca: '/',
    },
});

definePageMeta({
    layout: 'home',
    section: 'home',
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

