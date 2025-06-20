<script setup lang="ts">
import { en, ca, es } from '@nuxt/ui/locale';

const { locale } = useI18n();
</script>

<template>
    <UApp :locale="{ en, ca, es }[locale]">
        <div class="flex flex-col min-h-dvh">
            <LayoutHeader />

            <div class="flex-grow-1">
                <slot />
            </div>

            <LayoutFooter />
        </div>
    </UApp>
</template>
