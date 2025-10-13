<script setup lang="ts">
import type { Course } from '#shared/types/content';

defineProps<Course>();
const { t } = useI18n();

const section = useState<Section>('section');
</script>

<template>
    <UCard>
        <UCollapsible :disabled="!description">
            <div :class="!!description && 'cursor-pointer'">
                <div class="flex justify-between">
                    <div class="font-semibold">{{ subject }}</div>

                    <UBadge size="md" variant="soft" class="rounded-full" :class="!!section && 'hidden'">
                        {{ t('message.nthSemester', semester) }}
                    </UBadge>
                </div>
                <div class="text-sm">
                    <template v-if="!!programme">{{ programme }}, </template>
                    <span class="italic">{{ school }}</span>
                </div>
            </div>

            <template v-if="!!description" #content>
                <SharedPortableText :text-block="description" format="tech" />
            </template>
        </UCollapsible>
    </UCard>
</template>
