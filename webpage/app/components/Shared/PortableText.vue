<script setup lang="ts">
import { PortableText, type PortableTextVueComponents } from '@portabletext/vue';
import type { PortableTextBlock } from '@portabletext/types';

const {
    textBlock = [],
    format = 'neutral',
} = defineProps<{
    textBlock?: PortableTextBlock[],
    format?: 'neutral' | 'tech',
}>();

const placeholders = ref<Record<string, string>>({});

const { data: legalEmail } = await useFetchContent<ObfuscatedEmail>(groq`*[_type == 'personalInformation'][0].emails{
    'username': string::split(legal, '@')[0],
    'server': string::split(string::split(legal, '@')[1], '.')[0],
    'domain': string::split(string::split(legal, '@')[1], '.')[1],
}`);

const components: Record<typeof format, Partial<PortableTextVueComponents>> = {
    neutral: {
        block: {
            h1: (_, { slots }) => h('h1', { class: 'mb-5 font-bold text-4xl pb-2 border-b-2 border-primary-500/80' }, slots.default?.()),
            h2: (_, { slots }) => h('h2', { class: 'font-bold text-xl' }, slots.default?.()),
            normal: (_, { slots }) => h('p', { class: 'not-last:mb-5' }, slots.default?.()),
        },
        marks: {
            link: ({ value }, { slots }) => h('a', { href: value.href, target: '_blank', class: 'text-muted hover:text-dimmed' }, slots.default?.()),
            placeholder: ({ text }) => h('span', placeholders.value[text]),
        },
    },
    tech: {
        block: {
            normal: (_, { slots }) => h('p', { class: 'not-last:mb-5' }, slots.default?.()),
        },
        marks: {
            progLang: (_, { slots }) => h('span', { class: 'font-serif' }, slots.default?.()),
            link: ({ value }, { slots }) => h('a', { href: value.href, target: '_blank', class: 'text-muted hover:text-dimmed' }, slots.default?.()),
        },
    },
}

onMounted(() => {
    placeholders.value.email = `${legalEmail.value?.username}@${legalEmail.value?.server}.${legalEmail.value?.domain}`;
});
</script>

<template>
    <PortableText
        :value="textBlock"
        :components="components[format]"
    />
</template>
