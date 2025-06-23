<script setup lang="ts">
import { PortableText } from '@portabletext/vue';
import type { TechnicalContribution } from '~/app.types';

defineProps<TechnicalContribution>();

const { t } = useI18n();
</script>

<template>
    <UCard
        :ui="{
            root: 'ring-transparent shadow-md shadow-primary-400 max-w-90 sm:max-w-70',
            body: 'flex flex-col gap-1 sm:p-4 h-full',
        }"
    >
        <div class="font-semibold">
            {{ title }}
        </div>
            <USeparator />
        <div class="flex-grow-1 text-sm">
            <PortableText
                :value="description"
                :components="{
                    marks: {
                        progLang: (_, { slots }) => h('span', { class: 'font-serif' }, slots.default?.()),
                        link: ({ value }, { slots }) => h('a', { href: value.href, target: '_blank' }, slots.default?.()),
                    },
                }"
            />
        </div>
        <UButton
            :title="t('message.viewSource')"
            icon="hugeicons:source-code"
            variant="link"
            size="xl"
            :to="url"
            target="_blank"
            class="p-0 self-end"
        />
    </UCard>
</template>
