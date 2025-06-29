<script setup lang="ts">
import type { Talk } from '~/app.types';

const { locale } = useI18n();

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
    <HomeSharedSection name="scientificDissemination">
        <SectionsScientificDisseminationItemList v-if="!!talks" :talks="talks" />
    </HomeSharedSection>
</template>
