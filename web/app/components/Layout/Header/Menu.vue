<script setup lang="ts">
import type { NavigationMenuItem } from '#ui/types';

const tenant = useState<Tenant>('tenant');
const section = useState<Section>('section');
const localePath = useLocalePath();
const { t } = useI18n();

const { root: { sections: appSections } }  = useAppConfig();
const menu = computed(() => Object.entries(Object.groupBy(appSections, ({ group }) => group)).map(([ group, sections ]) => ({
    group,
    sections: sections?.map<NavigationMenuItem>(({ name, icon }) => ({
        label: t(`section.${name}.title`),
        icon,
        to: localePath(`${tenant.value}-${name}`),
    })),
    active: sections?.some(({ name }) => name === section.value),
})));
</script>

<template>
    <nav class="flex flex-row gap-4">
        <UPopover
            v-for="({ group, sections, active }, index) in menu" :key="index"
            mode="hover"
            :content="{
                align: 'end',
            }"
            :open-delay="200"
            :ui="{
                content: 'p-1 bg-primary-50',
            }"
        >
            <UButton
                variant="ghost"
                class="pt-10 pb-3 px-7 text-lg rounded-none rounded-b-lg font-semibold"
                active-variant="solid"
                :active
            >
                {{ t(`section.group.${group}.title`) }}
            </UButton>

            <template #content>
                <UNavigationMenu
                    :items="sections"
                    orientation="vertical"
                    :ui="{
                        link: 'text-md'
                    }"
                />
            </template>
        </UPopover>
    </nav>
</template>
