<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { md } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.md });
</script>

<template>
    <header>
        <UContainer class="flex flex-row justify-between items-center mb-20">
            <LayoutHeaderBreadcrumb />

            <LayoutHeaderMenu v-if="md" />
            <LayoutHeaderSlideover v-else />
        </UContainer>
    </header>
</template>
