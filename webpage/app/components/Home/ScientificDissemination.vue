<script setup lang="ts">
const n = 5;

const { t } = useI18n();

const { data: talks } = await useFetchContent<Talk[]>(
    getContentQuery('talk', {
        slice: groq`[0..${n - 1}]`,
    }),
    { online: t('message.online') },
);
</script>

<template>
    <HomeSharedSection v-if="!!talks" name="scientificDissemination">
        <SectionsScientificDisseminationItemList v-if="!!talks" :talks="talks" />
    </HomeSharedSection>
</template>
