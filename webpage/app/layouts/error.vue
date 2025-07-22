<script setup lang="ts">
import { en, ca } from '@nuxt/ui/locale';

const { locale } = useI18n();
</script>

<template>
    <UApp :locale="{ en, ca }[locale]">
        <slot />
    </UApp>
</template>
