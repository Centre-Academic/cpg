<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const localePath = useLocalePath();
const { md } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.md });
const { t } = useI18n();

const { sections }  = useAppConfig();

</script>

<template>
    <nav class="flex flex-col md:flex-row gap-3">
        <ULink
            v-for="(section, index) in sections" :key="index"
            exact
            raw
            class="w-5/6 md:w-fit py-5 lg:py-7 px-5 text-md md:text-lg rounded-none rounded-r-lg md:rounded-none md:rounded-b-lg self-start font-stretch-semi-condensed font-semibold md:font-medium hover:md:shadow-[0_5px_3px_-5px] flex flex-row gap-3 items-center"
            inactive-class="text-primary-300 md:text-primary-500 hover:bg-primary-500 hover:md:bg-primary-100 md:shadow-primary-400"
            active-class="bg-primary-500 text-primary-300 md:shadow-primary-900"
            :to="localePath(section.name)"
            @click="$emit('closeDialog')"
        >
            <UIcon :name="section.icon" v-if="!md" />
            {{ t(`section.${section.name}.title`) }}
        </ULink>
    </nav>
</template>
