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
  <HomeHero />

  <UContainer class="relative flex flex-col gap-10 sm:gap-20 items-center pt-10">
    <HomePublications />

    <HomeTechnicalContributions />

    <HomeScientificDissemination />

    <HomeThesisOffer />

    <HomeSupervisedTheses />

    <HomeTeaching />
  </UContainer>
</template>
