<script setup lang="ts">
import type { Talk } from '~/app.types';

const { locale, t } = useI18n();

const { data: talks } = await useSanityQuery<Talk[]>(groq`*[_type == 'talk'] | order(date desc) [0..4] {
    title,
    'location': select(
        location.online => $online,
        location.city[_key == $languageCode][0].value + ', ' + location.country[_key == $languageCode][0].value,
    ),
    date,
    event,
    'organiser': organiser->name + ' (' + organiser->acronym + ')',
    url,
}`, {
    languageCode: locale,
    online: t('message.online'),
});
</script>

<template>
    <HomeSharedSection name="scientificDissemination">
        <SectionsScientificDisseminationItemList v-if="!!talks" :talks="talks" />
    </HomeSharedSection>
</template>
