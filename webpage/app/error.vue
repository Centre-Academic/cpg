<script setup lang="ts">
import type { NuxtError } from '#app';

defineProps<{
    error: NuxtError;
}>();
</script>

<template>
    <NuxtLayout name="error">
        <div class="h-dvh grid grid-cols-1 lg:grid-cols-2 place-items-center bg-[url(/assets/img/line-graph.svg)] bg-no-repeat bg-contain bg-bottom px-20">
            <div class="flex flex-col items-center">
                <div class="text-9xl">{{ error.statusCode }}</div>
                <div class="text-2xl">{{ error.statusMessage }}</div>
            </div>
        </div>
    </NuxtLayout>
</template>
