<script setup lang="ts">
import type { Publication } from '~/app.types';

const localePath = useLocalePath();
const { t } = useI18n();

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
    <div
        class="w-full md:w-[70%] flex flex-col gap-3"
        v-motion
        :initial="{
            opacity: 0,
            y: 10,
        }"
        :visible="{
            opacity: 1,
            transition: {
                delay: 200,
            }
        }"
    >
        <div class="text-center">{{ t('section.publications.title') }}</div>

        <div class="flex flex-col gap-4">
            <SectionsPublicationCard
                v-for="(publication, index) in publications"
                :key="index"
                v-bind="publication"
            />
        </div>

        <UButton
            :label="t('message.viewAll', { elements: t('message.publications') })"
            trailing-icon="lucide:chevrons-right"
            variant="link"
            class="place-self-end"
            :to="localePath('publications')"
        />
    </div>
</template>