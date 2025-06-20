<script setup lang="ts">
const route = useRoute();
const localePath = useLocalePath();

const menuItems = [{
    title: 'Publications',
    urlName: 'publications',
    icon: 'lucide:book',
}];
</script>

<template>
    <nav class="flex flex-col gap-1">
        <template v-for="(item, index) in menuItems" :key="index">
            <UButton
                :label="item.title"
                :icon="item.icon"
                :active="item.urlName === route.name"
                active-variant="solid"
                focus-variant="solid"
                variant="ghost"
                :to="localePath(item.urlName)"
                :ui="{
                    label: 'text-primary-200',
                    leadingIcon: 'text-xl',
                }"
                class="p-3 text-md rounded-sm"
            />
        </template>
    </nav>
</template>
