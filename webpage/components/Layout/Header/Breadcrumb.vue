<script setup lang="ts">
const localePath = useLocalePath();
const route = useRoute();
const { t } = useI18n();
</script>

<template>
    <div class="flex flex-row gap-1 items-center font-semibold text-primary-500">
        <UButton
            :title="t('message.home')"
            icon="lucide:house"
            variant="ghost"
            :to="localePath('/')"
            class="text-3xl"
        />
        <UIcon name="lucide:chevron-right" class="text-lg lg:text-2xl" />
        <span class="text-lg lg:text-2xl">
            {{ t(`section.${(route.name as string)?.split('___')[0]}.title`) }}
        </span>
    </div>
</template>