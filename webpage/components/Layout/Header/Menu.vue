<script setup lang="ts">
const route = useRoute();
const localePath = useLocalePath();

const { sections }  = useAppConfig();
const { t } = useI18n();
</script>

<template>
    <nav class="flex flex-col gap-1">
        <template v-for="(section, index) in sections" :key="index">
            <UButton
                :label="t(`section.${section.name}.title`)"
                :icon="section.icon"
                :active="section.name === (route.name as string)?.split('___')[0]"
                active-variant="solid"
                focus-variant="solid"
                variant="ghost"
                :to="localePath(section.name)"
                :ui="{
                    label: 'text-primary-200',
                    leadingIcon: 'text-xl',
                }"
                class="p-3 text-md rounded-sm"
                @click="$emit('closeDialog')"
            />
        </template>
    </nav>
</template>
