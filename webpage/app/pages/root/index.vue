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
        <div class="h-[320px] sm:h-[500px] bg-[url(/assets/img/cristian.jpg)] bg-no-repeat bg-cover lg:bg-right transition-[height] duration-300 shadow-lg" />

        <UContainer class="mt-10 flex flex-col gap-10 sm:gap-20 items-center -my-7">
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

