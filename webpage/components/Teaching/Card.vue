<script setup lang="ts">
import type { Course } from '~/app.types';

defineProps<Course>();
</script>

<template>
    <UCard
        :ui="{
            root: 'ring-transparent shadow-md shadow-primary-400',
            body: 'flex flex-col gap-3 sm:p-4',
        }"
    >
        <UCollapsible>
            <div :class="!!description && 'cursor-pointer'" class="">
                <div class="font-semibold">{{ subject }}</div>
                <div class="text-sm">{{ degree }}, <span class="italic">{{ school.fullName }}</span></div>
            </div>

            <template #content v-if="!!description">
                <div class="mt-3 p-2 bg-primary-50 rounded-sm">
                    <div class="text-sm">
                        <SharedPortableText :text-block="description" />
                    </div>
                </div>
            </template>
        </UCollapsible>
    </UCard>
</template>
