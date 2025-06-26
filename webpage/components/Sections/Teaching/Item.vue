<script setup lang="ts">
import type { Course } from '~/app.types';

defineProps<Course>();
</script>

<template>
    <UCard>
        <UCollapsible>
            <div :class="!!description && 'cursor-pointer'">
                <div class="font-semibold">{{ subject }}</div>
                <div class="text-sm">{{ degree }}, <span class="italic">{{ school.fullName }}</span></div>
            </div>

            <template #content v-if="!!description">
                <SharedPortableText :text-block="description" />
            </template>
        </UCollapsible>
    </UCard>
</template>
