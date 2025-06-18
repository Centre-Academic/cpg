<script setup lang="ts">
import { PortableText } from '@portabletext/vue';
import type { AboutPersonal } from '~/app.types';

const { data, status } = await useSanityQuery<AboutPersonal>(groq`*[_type == 'about'][0]{
    name,
    surname,
    'presentation': presentation[_key == $languageCode][0].value,
}`, {
    languageCode: 'en-GB',
});
</script>

<template>
    <div class="grid grid-cols-1 md:grid-cols-2 pt-12 md:pt-24">
        <div>
            <img src="@/assets/man-with-dog.png" class="mx-auto" />
        </div>
        <div class="flex flex-col gap-5 md:text-right md:order-first">
            <h3 class="flex flex-col">
                <span
                    class="font-bold text-2xl"
                    v-motion
                    :initial="{
                        opacity: 0,
                        x: -10,
                    }"
                    :enter="{
                        opacity: 1,
                        x: 0,
                        transition: {
                            duration: 500,
                        },
                    }"
                >
                    {{ data?.name }}
                </span>
                <span
                    class="font-black text-5xl"
                    v-motion
                    :initial="{
                        opacity: 0,
                        x: -10,
                    }"
                    :enter="{
                        opacity: 1,
                        x: 0,
                        transition: {
                            delay: 200,
                            duration: 500,
                        },
                    }"
                >
                    {{ data?.surname }}
                </span>
            </h3>
            <div
                v-motion
                :initial="{
                    opacity: 0,
                    y: 10,
                }"
                :enter="{
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 700,
                    },
                }"
            >
                <PortableText
                    :v-if="status === 'success' && !!data"
                    :value="data!.presentation"
                    :components="{
                        block: {
                            normal: (_, { slots }) => h('p', { class: 'mb-3' }, slots.default?.()),
                        },
                        marks: {
                            'prog-lang': (_, { slots }) => h('span', { class: 'font-serif' }, slots.default?.()),
                            package: (_, { slots }) => h('span', { class: 'font-bold' }, slots.default?.()),
                            code: (_, { slots }) => h('span', { class: 'font-mono' }, slots.default?.()),
                            link: ({ value }, { slots }) => h('a', { href: value.href, target: '_blank' }, slots.default?.()),
                        },
                    }"
                />
            </div>
        </div>
    </div>
</template>
