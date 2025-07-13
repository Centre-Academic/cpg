<script setup lang="ts">
const { locales, setLocale, locale: currentLocale } = useI18n();
const { icons } = useAppConfig();
</script>

<template>
    <div class="">
        <UPopover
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
                    v-for="(locale, index) in locales"
                    :key="index"
                    :label="locale.name"
                    variant="ghost"
                    :active="locale.code === currentLocale"
                    active-variant="soft"
                    class="cursor-pointer"
                    @click="setLocale(locale.code)"
                />
            </template>
        </UPopover>
    </div>
</template>
