<script setup lang="ts">
const { name: sectionName } = defineProps<{
    name: string;
}>();
const tenant = useState<Tenant>('tenant');

const { root, icons } = useAppConfig();
const kind = root.sections.find(({ name }) => name === sectionName)?.kind;

const localePath = useLocalePath();
const { t } = useI18n();
</script>

<template>
    <div
        v-motion
        class="w-full lg:w-3/4 transition-[width] duration-300 flex flex-col gap-3"
        :initial="{
            opacity: 0,
            y: 10,
        }"
        :visible-once="{
            opacity: 1,
            transition: {
                delay: 200,
            },
        }"
    >
        <SharedHeading :title="t(`section.${sectionName}.title`)" />

        <slot />

        <UButton
            :label="t('message.viewAll', { elements: t(`message.${kind}`) })"
            :trailing-icon="icons.chevronsRight"
            variant="link"
            class="place-self-end"
            :to="localePath(`${tenant}-${sectionName}`)"
        />
    </div>
</template>
