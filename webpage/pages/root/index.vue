<script setup lang="ts">
import type { NameVariants } from '~/app.types';

defineI18nRoute({
    paths: {
        en: '/',
        ca: '/',
        // es: '/',
    },
});

definePageMeta({
    layout: 'home',
});

const { t } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

useSeoMeta({
    title: `${t('message.home')} - ${nameVariants.value.full}`,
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

