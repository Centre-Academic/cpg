<script setup lang="ts">
import type { NuxtError } from '#app';

defineProps<{
    error: NuxtError;
}>();
</script>

<template>
    <NuxtLayout name="error">
        <div class="bg-linear-to-t from-primary-400/50 via-transparent to-primary-400/50">
            <div
                class="h-dvh grid grid-cols-1 sm:grid-cols-2 place-items-center px-20 bg-contain bg-repeat-x
                bg-[url(/assets/img/line-graph.svg),url(/assets/img/line-graph.svg)] bg-position-[left_-50vw_top_5vh,left_bottom_5vh]
                sm:bg-[url(/assets/img/line-graph.svg)] sm:bg-bottom"
            >
                <div class="flex flex-col items-center">
                    <div class="text-9xl">{{ error.statusCode }}</div>
                    <div class="text-2xl">{{ error.statusMessage }}</div>
                </div>
            </div>
        </div>
    </NuxtLayout>
</template>
