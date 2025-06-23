<script setup lang="ts">
definePageMeta({
    layout: 'home',
});
</script>

<template>
    <UContainer class="flex flex-col gap-20 items-center">
        <HomePresentation />

        <HomePublications />

        <HomeTechnicalContributions />

        <HomeDissemination />
    </UContainer>
</template>

