<script setup lang="ts">
import type { NuxtError } from '#app';

defineProps<{
    error: NuxtError;
}>();
</script>

<template>
    <NuxtLayout name="error">
        <div class="h-dvh grid grid-cols-2 place-items-center bg-[url(/assets/img/line-graph.svg)] bg-repeat-x bg-center">
            <div class="flex flex-col items-center bg-neutral-300 mt-75 px-5">
                <div class="text-9xl">{{ error.statusCode }}</div>
                <div class="text-2xl">{{ error.statusMessage }}</div>
            </div>
        </div>
    </NuxtLayout>
</template>
