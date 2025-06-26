<script setup lang="ts">
import type { Publication } from '~/app.types';

const { data: publications } = await useSanityQuery<Publication[]>(groq`*[_type == 'publication'] | order(date desc) [0..2] {
    title,
    abstract,
    authors,
    date,
    type,
    links,
}`);
</script>

<template>
    <HomeSharedSection name="publications">
        <div class="flex flex-col gap-4">
            <SectionsPublicationsItem
                v-for="(publication, index) in publications"
                :key="index"
                v-bind="publication"
            />
        </div>
    </HomeSharedSection>
</template>
