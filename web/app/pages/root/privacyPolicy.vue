<script setup lang="ts">
useState<string>('page').value = 'privacyPolicy';
useState<Section>('section').value = void 0;

definePageMeta({
  i18n: {
    paths: {
      en: '/privacy-policy',
      ca: '/politica-de-privadesa',
    },
  },
});
</script>

<template>
  <StaticPage />
</template>