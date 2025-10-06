<script setup lang="ts">
const { data: privacyPolicy } = await useFetchContent<StaticText>(
    groq`*[_type == 'staticContent' && name.current == 'privacy-policy'][0].text[_key == $languageCode][0].value`,
);

const { data: legalEmail } = await useFetchContent<ObfuscatedEmail>(
    groq`*[_type == 'personalInformation'][0].emails{
        'username': string::split(legal, '@')[0],
        'server': string::split(string::split(legal, '@')[1], '.')[0],
        'domain': string::split(string::split(legal, '@')[1], '.')[1],
    }`,
);

if (!privacyPolicy) {
    console.warn('No privacy policy text found.');
}
</script>

<template>
    <SharedPortableText
        :text-block="privacyPolicy || []"
        :placeholder-values="{
            email: legalEmail || {
                username: '',
                server: '',
                domain: '',
            },
        }"
    />
</template>