<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { sm } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.sm });

const route = useRoute();
const localePath = useLocalePath();

const pageTitle = {
    publications: 'Publications',
}[route.name];

const headerTitleItems = ref([
    {
        icon: 'lucide:house',
        to: localePath('/'),
    },
    {
        label: pageTitle,
    }
]);
</script>

<template>
    <header class="p-2">
        <UContainer class="flex flex-row justify-between py-4 items-center">
            <UBreadcrumb
                :items="headerTitleItems"
                :ui="{
                    separatorIcon: 'text-2xl',
                    linkLabel: 'text-2xl',
                    linkLeadingIcon: 'text-2xl',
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
                    <ULink :to="localePath('/')" class="text-primary-400">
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
