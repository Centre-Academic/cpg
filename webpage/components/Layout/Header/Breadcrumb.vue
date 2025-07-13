<script setup lang="ts">
import type { Section } from '@/app.types';

const localePath = useLocalePath();
const { t } = useI18n();

const section = useState<Section>('section');
</script>

<template>
    <div class="flex flex-row gap-1 items-center font-semibold text-primary-500">
        <UButton
            :title="t('section.home.title')"
            icon="lucide:house"
            variant="ghost"
            :to="localePath('/')"
            class="text-3xl"
        />
        <UIcon name="lucide:chevron-right" class="text-lg lg:text-2xl" />
        <span class="text-lg lg:text-2xl">
            <ClientOnly>{{ t(`section.${section}.title`) }}</ClientOnly>
        </span>
    </div>
</template>