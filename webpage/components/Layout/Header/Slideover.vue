<script setup lang="ts">
import type { NameVariants } from '@/app.types';

const localePath = useLocalePath();
const nameVariants = useState<NameVariants>('nameVariants');

const openedDialog = ref(false);
</script>

<template>
    <USlideover
        :ui="{
            content: 'w-xs bg-primary-600 shadow-[0px_0px_10px_1px] sm:shadow-[0px_0px_10px_1px] shadow-primary-700 sm:ring-0',
            header: 'border-0 mb-5',
            body: 'p-0 sm:p-0',
        }"
        :close="{ size: 'xl', color: 'primary', class: 'cursor-pointer' }"
        v-model:open="openedDialog"
    >
        <UButton
            icon="lucide:menu"
            variant="ghost"
            class="my-3 cursor-pointer text-3xl"
        />

        <template #title>
            <ULink :to="localePath('/')" class="text-primary-300 hover:text-secondary-300">
                {{ nameVariants.doctor }}
            </ULink>
        </template>

        <template #body>
            <LayoutHeaderMenu @close-dialog="openedDialog = false" />
        </template>
    </USlideover>
</template>