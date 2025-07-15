<script setup lang="ts">
defineI18nRoute({
    paths: {
        en: '/',
        ca: '/',
    },
});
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

