<script setup lang="ts">
import { en, ca } from '@nuxt/ui/locale';

const { locale } = useI18n();

useHead({
    bodyAttrs: {
        class: 'bg-neutral-300',
    },
});
</script>

<template>
    <UApp :locale="{ en, ca }[locale]">
        <slot />
    </UApp>
</template>
