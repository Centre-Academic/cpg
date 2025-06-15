<script setup lang="ts">
const mockPublications = [
    {
        title: 'Functional relevance based on the continuous Shapley value',
        authors: [
            'Pero Delicado',
            'Cristian',
        ],
        date: '2024',
        type: 'article',
        abstract: '',
        links: [
            { label: '', url: '', source: 'journal' },
            { label: '', url: '', source: 'orcid' },
        ],
    },
    {
        title: 'Multidimensional scaling for big data',
        authors: [
            'Pero Delicado',
            'Cristian',
        ],
        date: '2024',
        type: 'article',
        abstract: '',
        links: [
            { label: '', url: '', source: 'journal' },
        ],
    },
    {
        title: 'Interpreting Machine Learning Models for Survival Analysis: A Study of Cutaneous Melanoma Using the SEER Database',
        authors: [
            'Carlos',
            'Vero',
            'Cristian',
            'Pero Delicado',
        ],
        date: '2024',
        type: 'conference-paper',
        abstract: '',
        links: [
            { label: '', url: '', source: 'journal' },
        ],
    },
];

const columns = [
    { accessorKey: 'date' },
    { accessorKey: 'title' },
    { accessorKey: 'authors' },
    { accessorKey: 'type' },
    { accessorKey: 'abstract' },
    {
        id: 'card',
        meta: {
            class: {
                td: 'whitespace-normal',
            },
        },
    },
];

const filterPublications = ref('');
</script>

<template>
    <UContainer class="flex flex-col w-fit sm:max-w-[70%]">
        <UInput v-model="filterPublications" class="px-4 self-end" placeholder="Filter..." />
        <UTable
            :data="mockPublications"
            :columns="columns"
            v-model:global-filter="filterPublications"
            :column-visibility="{ date: false, title: false, authors: false, type: false, abstract: false }"
            :ui="{
                tr: 'border-0',
                td: 'py-2',
            }"
        >
            <template #card-cell="{ row }">
                <PublicationCard v-bind="row.original" />
            </template>
        </UTable>
    </UContainer>
</template>
