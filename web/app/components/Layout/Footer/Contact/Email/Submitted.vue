<script setup lang="ts">
const { error } = defineProps<{
    error: boolean;
}>();

defineEmits<{
    close: [],
}>();

const { t } = useI18n();

const statusString = ['Ok', 'Ko'][Number(error)];
</script>

<template>
    <div class="m-15 flex flex-col gap-5 items-center text-center">
        <h1 class="font-semibold text-3xl">{{ t(`message.contactEmail${statusString}Heading`) }}</h1>
        <div>{{ t(`message.contactEmail${statusString}Text`) }}</div>
        <UButton
            :label="t('message.close')"
            @click="$emit('close')"
        />
    </div>
</template>

