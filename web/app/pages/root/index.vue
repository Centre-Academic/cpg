<script setup lang="ts">
useState<string>('page').value = 'home';
useState<Section>('section').value = void 0;

defineI18nRoute({
    paths: {
        en: '/',
        ca: '/',
    },
});
</script>

<template>
    <div>
        <HomeImage />

        <UContainer class="flex flex-col gap-10 sm:gap-20 items-center">
            <HomePresentation />

            <HomePublications />

            <HomeTechnicalContributions />

            <HomeScientificDissemination />

            <HomeThesisOffer />

            <HomeSupervisedTheses />

            <HomeTeaching />
        </UContainer>
    </div>
</template>
