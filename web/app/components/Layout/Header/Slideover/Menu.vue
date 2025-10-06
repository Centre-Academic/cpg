<script setup lang="ts">
import type { NavigationMenuItem } from '#ui/types';

const emit = defineEmits<{
    closeDialog: [],
}>();

const tenant = useState<Tenant>('tenant');
const localePath = useLocalePath();
const { t } = useI18n();

const { root: { sections } }  = useAppConfig();
const menu = computed(() => Object.entries(Object.groupBy(sections, ({ group }) => group)).flatMap<NavigationMenuItem>(([ group, sections ]) => [
    {
        label: t(`section.group.${group}.title`),
        type: 'label',
    },
    ...sections?.map(({ name, icon }) => ({
        label: t(`section.${name}.title`),
        icon,
        to: localePath(`${tenant.value}-${name}`),
        onSelect: () => emit('closeDialog'),
    })) || [],
]));
</script>

<template>
    <UNavigationMenu
        :items="menu"
        orientation="vertical"
        :ui="{
            list: 'flex flex-col gap-1',
            link: 'px-5 py-3 text-md before:rounded-none text-primary-200 hover:bg-primary-500 hover:text-primary-200 data-active:bg-primary-500',
            linkLeadingIcon: 'text-primary-200 group-hover:text-primary-200',
        }"
    />
</template>
