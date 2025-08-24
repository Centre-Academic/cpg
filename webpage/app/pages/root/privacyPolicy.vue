<script setup lang="ts">
useState<string>('page').value = 'privacyPolicy';
useState<Section>('section').value = void 0;

defineI18nRoute({
    paths: {
        en: '/privacy-policy',
        ca: '/politica-de-privadesa',
    },
});

const { data: privacyPolicy } = await useFetchContent<StaticText>(
    groq`*[_type == 'staticContent' && name.current == 'privacy-policy'][0].text[_key == $languageCode][0].value`,
);

if (!privacyPolicy) {
    console.warn('No privacy policy text found.');
}
</script>

<template>
    <UContainer class="md:w-1/2 transition-[width] duration-300">
        <SharedPortableText :text-block="privacyPolicy || []" />
    </UContainer>
</template>