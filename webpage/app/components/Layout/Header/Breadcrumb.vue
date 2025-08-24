<script setup lang="ts">
const localePath = useLocalePath();
const { t } = useI18n();
const { icons } = useAppConfig();

const section = useState<Section>('section');
</script>

<template>
    <div class="flex flex-row gap-1 items-center font-semibold text-primary-500">
        <UButton
            :title="t('message.home')"
            :icon="icons.home"
            variant="ghost"
            :to="localePath('/')"
            class="text-3xl"
        />
        <UIcon
            v-if="!!section"
            :name="icons.chevronRight"
            class="text-lg lg:text-2xl"
        />
        <span v-if="!!section" class="text-lg lg:text-2xl">
            <ClientOnly>{{ t(`section.${section}.title`) }}</ClientOnly>
        </span>
    </div>
</template>