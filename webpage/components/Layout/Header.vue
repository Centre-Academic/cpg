<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { lg } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.lg });
</script>

<template>
    <header>
        <UContainer class="flex flex-row justify-between items-center lg:items-baseline-last mb-5 sm:mb-10 md:mb-20">
            <LayoutHeaderBreadcrumb />

            <LayoutHeaderMenu v-if="lg" />
            <LayoutHeaderSlideover v-else />
        </UContainer>
    </header>
</template>
