<script setup lang="ts">
const filter = defineModel<string>();

const { t } = useI18n();
</script>

<template>
    <UContainer class="flex flex-col gap-4 lg:w-3/4 transition-[width] duration-300">
        <UInput v-model="filter" class="self-center md:self-end w-full md:w-50 duration-300" :placeholder="t('message.filter')" />

        <slot />
    </UContainer>
</template>

