<script setup lang="ts">
import type { NuxtError } from '#app';

defineProps<{
    error: NuxtError;
}>();
</script>

<template>
    <NuxtLayout name="error">
        <UContainer class="h-dvh flex flex-col justify-center items-center">
            <div class="text-9xl">{{ error.statusCode }}</div>
            <div class="text-2xl">{{ error.statusMessage }}</div>
        </UContainer>
    </NuxtLayout>
</template>
