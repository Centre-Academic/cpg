<script setup lang="ts">
import { PortableText } from '@portabletext/vue';
import type { Publication } from '~/app.types';

defineProps<Publication>();

const dayjs = useDayjs();
const { t } = useI18n();

const icons: Record<string, string> = {
    journal: 'lucide:book-open',
    arxiv: 'academicons:arxiv',
};
</script>

<template>
    <UCard
        :ui="{
            root: 'ring-transparent shadow-md shadow-primary-400',
            body: 'flex flex-col gap-3 sm:p-4',
        }"
    >
        <UCollapsible>
            <div class="cursor-pointer">
                <div>
                    <span class="font-semibold">{{ title }}</span> ({{ dayjs(date).year() }})
                </div>
                <div class="flex flex-row flex-wrap gap-1 items-center">
                    <template
                        v-for="(author, index) in authors"
                        :key="index"
                    >
                        <UIcon v-if="index !== 0" name="ep:minus" />
                        <span class="italic">{{ author }}</span>
                    </template>
                </div>
            </div>

            <template #content>
                <div class="flex flex-col gap-1 mt-3 p-2 bg-primary-50 rounded-sm">
                    <div class="font-semibold">{{ t('message.abstract') }}</div>
                    <USeparator />
                    <div class="text-sm">
                        <PortableText
                            :value="abstract"
                            :components="{
                                marks: {
                                    progLang: (_, { slots }) => h('span', { class: 'font-serif' }, slots.default?.()),
                                    link: ({ value }, { slots }) => h('a', { href: value.href, target: '_blank' }, slots.default?.()),
                                },
                        }"
                        />
                    </div>
                </div>
            </template>
        </UCollapsible>

        <div class="flex flex-row justify-end gap-2">
            <UButton
                v-for="({ source, url }, index) in links"
                :key="index"
                :icon="icons[source]"
                size="xl"
                variant="soft"
                class="p-1.5 rounded-full"
                :class="`order-${Object.keys(icons).indexOf(source) + 1}`"
                :to="url"
                target="_blank"
            />
            <UBadge size="md" variant="soft" class="rounded-full order-last">{{ type }}</UBadge>
        </div>
    </UCard>
</template>
