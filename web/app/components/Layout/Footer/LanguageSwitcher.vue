<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { sm } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.sm });
// Unable to fix "TS2339: Property 'setLocale' does not exist on type 'Composer<...>'"
const { locales, setLocale, locale: currentLocale } = useI18n() as any; // eslint-disable-line @typescript-eslint/no-explicit-any

const { icons } = useAppConfig();
</script>

<template>
    <UPopover
        v-if="sm"
        mode="hover"
        :ui="{
            content: 'flex flex-col gap-1 p-2 bg-primary-50',
        }"
    >
        <UButton
            :icon="icons.languageSwitcher"
            variant="link"
            class="cursor-pointer text-xl sm:text-3xl"
        />

        <template #content>
            <UButton
                v-for="locale in locales"
                :key="locale.code"
                :label="locale.name"
                variant="ghost"
                :active="locale.code === currentLocale"
                active-variant="soft"
                class="cursor-pointer"
                @click="setLocale(locale.code)"
            />
        </template>
    </UPopover>
    <div v-else class="flex flex-row justify-center">
        <UButton
            v-for="locale in locales"
            :key="locale.code"
            :label="locale.name"
            variant="link"
            :active="locale.code === currentLocale"
            active-class="font-bold"
            @click="setLocale(locale.code)"
        />
    </div>
</template>
