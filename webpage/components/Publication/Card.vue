<script setup lang="ts">
defineProps<{
    type: string;
    title: string;
    authors: string[];
    date: string;
    links: {
        label: string;
        url: string;
        source: string;
    }[];
    abstract: string;
}>();

const icons = {
    journal: 'lucide:book-open',
    orcid: 'academicons:orcid',
}
</script>

<template>
    <UCard
        :ui="{
            root: 'ring-transparent shadow-md shadow-primary-400',
        }"
        class="flex flex-col"
    >
        <UCollapsible>
            <div>
                <span class="font-semibold">{{ title }}</span> ({{ date }})
            </div>
            <div>
                <span class="italic">{{ authors.join(' - ') }}</span>
            </div>

            <template #content>
                <div class="flex flex-col gap-1 py-2">
                    <USeparator />
                    <div class="font-semibold">Abstract</div>
                    <div>{{ abstract }}</div>
                </div>
            </template>
        </UCollapsible>

        <div class="flex flex-row justify-end gap-2 align-middle">
            <div class="flex flex-row">
                <UButton
                    v-for="(link, index) in links"
                    :key="index"
                    :icon="icons[link.source]"
                    size="xl"
                    variant="ghost"
                    class="p-1"
                />
                </div>
            <UBadge size="sm" variant="soft" class="rounded-full">{{ type }}</UBadge>
        </div>
    </UCard>
</template>
