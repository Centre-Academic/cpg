<script setup lang="ts">
import { PortableText } from '@portabletext/vue';
import type { PortableTextBlock } from '@portabletext/types';

defineProps<{ textBlock: PortableTextBlock[] }>();
</script>

<template>
    <PortableText
        :value="textBlock"
        :components="{
            block: {
                normal: (_, { slots }) => h('p', { class: 'not-last:mb-5' }, slots.default?.()),
            },
            marks: {
                progLang: (_, { slots }) => h('span', { class: 'font-serif' }, slots.default?.()),
                link: ({ value }, { slots }) => h('a', { href: value.href, target: '_blank', class: 'text-muted hover:text-dimmed' }, slots.default?.()),
            },
        }"
    />
</template>
