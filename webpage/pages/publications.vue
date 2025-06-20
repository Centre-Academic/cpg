<script setup lang="ts">
import type { Publication } from '~/app.types';

defineI18nRoute({
    paths: {
        en: '/publications',
        ca: '/publicacions',
        // es: '/publicaciones',
    },
});

const { t } = useI18n();

const { data: publications } = await useSanityQuery<Publication[]>(groq`*[_type == 'publication'] | order(date desc) {
    title,
    abstract,
    authors,
    'authorsString': array::join(authors, ', '),
    date,
    type,
    links,
}`);

const columns = [
    { accessorKey: 'date' },
    { accessorKey: 'title' },
    { accessorKey: 'authorsString' },
    { accessorKey: 'type' },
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
    <UContainer class="flex flex-col w-full sm:w-[90%] lg:w-[70%]">
        <UInput v-model="filterPublications" class="px-4 self-end" :placeholder="t('message.filter')" />
        <UTable
            v-if="!!publications"
            :data="publications"
            :columns="columns"
            v-model:global-filter="filterPublications"
            :column-visibility="{ date: false, title: false, authorsString: false, type: false }"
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
