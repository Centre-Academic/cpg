<script setup lang="ts">
const { data: privacyPolicy } = await useFetchContent<StaticText>(
    groq`*[_type == 'staticContent' && name.current == 'privacy-policy'][0].text[_key == $languageCode][0].value`,
);

if (!privacyPolicy) {
    console.warn('No privacy policy text found.');
}
</script>

<template>
    <SharedPortableText :text-block="privacyPolicy || []" />
</template>