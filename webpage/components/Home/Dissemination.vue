<script setup lang="ts">
import type { Talk } from '~/app.types';

const localePath = useLocalePath();
const { t, locale } = useI18n();

const { data: talks } = await useSanityQuery<Talk[]>(groq`*[_type == 'dissemination'] | order(start desc) {
    title,
    'location': location[_key == $languageCode][0].value,
    event,
    organization,
    start,
    end,
}`, {
    languageCode: locale,
});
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
        <div class="text-center">{{ t('section.dissemination.title') }}</div>

        <DisseminationAccordion v-if="!!talks" :talks="talks" />

        <UButton
            :label="t('message.viewAll', { section: 'section.dissemination.name' })"
            trailing-icon="lucide:chevrons-right"
            variant="link"
            class="place-self-end"
            :to="localePath('dissemination')"
        />
    </div>
</template>
