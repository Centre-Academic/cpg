<script setup lang="ts">
const localePath = useLocalePath();
const { icons } = useAppConfig();
const { doctorName } = useNameVariants();

const openedDialog = ref(false);
</script>

<template>
    <USlideover
        v-model:open="openedDialog"
        :ui="{
            content: 'w-xs bg-primary-600 shadow-[0px_0px_10px_1px] sm:shadow-[0px_0px_10px_1px] shadow-primary-700 sm:ring-0',
            header: 'border-0 mb-5',
            body: 'p-0 sm:p-0',
        }"
        :close="{ size: 'xl', color: 'primary', class: 'cursor-pointer' }"
    >
        <UButton
            :icon="icons.menu"
            variant="ghost"
            class="my-3 cursor-pointer text-3xl"
        />

        <template #title>
            <ULink :to="localePath('/')" class="text-primary-300 hover:text-secondary-300">
                {{ doctorName }}
            </ULink>
        </template>

        <template #body>
            <LayoutHeaderSlideoverMenu @close-dialog="openedDialog = false" />
        </template>
    </USlideover>
</template>