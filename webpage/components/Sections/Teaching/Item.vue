<script setup lang="ts">
import type { Course } from '@/shared/types/content';

defineProps<Course>();
const { t, } = useI18n();

const section = useState<Section>('section');
</script>

<template>
    <UCard>
        <UCollapsible :disabled="!description">
            <div :class="!!description && 'cursor-pointer'">
                <div class="flex justify-between">
                    <div class="font-semibold">{{ subject }}</div>

                    <UBadge size="md" variant="soft" class="rounded-full" :class="section !== 'home' && 'hidden'">
                        {{ t('message.nthSemester', semester) }}
                    </UBadge>
                </div>
                <div class="text-sm">
                    {{ programme }}, <span class="italic">{{ school }}</span>
                </div>
            </div>

            <template #content v-if="!!description">
                <SharedPortableText :text-block="description" />
            </template>
        </UCollapsible>
    </UCard>
</template>
