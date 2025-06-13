<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { sm } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.sm });
</script>

<template>
    <header class="p-2">
        <UContainer class="flex flex-row justify-between py-4">
            <UButton
                icon="lucide:house"
                variant="ghost"
                size="xl"
                to="/"
                :ui="{
                    leadingIcon: 'text-2xl'
                }"
            />
            <LayoutHeaderMenu v-if="sm" />
            <USlideover v-else
                :ui="{
                    content: 'w-xs bg-primary-600 shadow-primary-700 shadow-[0px_0px_10px_1px]',
                    header: 'border-0',
                }"
                :close="{ size: 'xl', color: 'primary' }"
                
            >
                <UButton
                    icon="lucide:menu"
                    variant="ghost"
                    size="xl"
                    :ui="{
                        leadingIcon: 'text-2xl'
                    }"
                />

                <template #title>
                    <ULink to="/" class="text-primary-400">
                        Cristian Pachón-García
                    </ULink>
                </template>

                <template #body>
                    <LayoutHeaderMenu />
                </template>
            </USlideover>
        </UContainer>
    </header>
</template>
