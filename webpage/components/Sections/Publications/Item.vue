<script setup lang="ts">
import type { NameVariants, Publication } from '~/app.types';

defineProps<Publication>();

const dayjs = useDayjs();
const { t } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

const icons: Record<string, string> = {
    journal: 'lucide:book-open',
    arxiv: 'academicons:arxiv',
};
</script>

<template>
    <UCard
        :ui="{
            body: 'gap-3',
        }"
    >
        <UCollapsible
            :ui="{
                content: 'flex flex-col gap-1',
            }"
        >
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
                        <span
                            class="italic"
                            :class="Object.values(nameVariants).includes(author) && 'underline'"
                        >{{ author }}</span>
                    </template>
                </div>
            </div>

            <template #content>
                <div class="font-semibold">{{ t('message.abstract') }}</div>
                <USeparator />
                <SharedPortableText :text-block="abstract" />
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
