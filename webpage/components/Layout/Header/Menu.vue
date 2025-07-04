<script setup lang="ts">
import type { Tenant } from '~/app.types';
import { breakpointsTailwind } from '@vueuse/core';

const tenant = useState<Tenant>('tenant');
const localePath = useLocalePath();
const { lg } = useBreakpoints(breakpointsTailwind, { ssrWidth: breakpointsTailwind.lg });
const { t } = useI18n();

const { root: { sections } }  = useAppConfig();
</script>

<template>
    <nav class="flex flex-col lg:flex-row gap-1">
        <ULink
            v-for="(section, index) in sections" :key="index"
            exact
            raw
            class="w-full lg:w-fit py-5 lg:py-7 lg:pt-10 lg:pb-3 px-5 lg:px-3 text-md lg:text-lg rounded-none lg:rounded-none lg:rounded-b-lg self-start font-stretch-semi-condensed font-semibold lg:font-medium hover:lg:shadow-[0_5px_3px_-5px] flex flex-row gap-3 items-center"
            inactive-class="text-primary-300 lg:text-primary-500 hover:bg-primary-500 hover:lg:bg-primary-400 hover:lg:text-primary-300 lg:shadow-primary-400"
            active-class="bg-primary-500 lg:bg-primary-600 text-primary-300 lg:shadow-primary-900"
            :to="localePath(`${tenant}-${section.name}`)"
            @click="$emit('closeDialog')"
        >
            <UIcon :name="section.icon" v-if="!lg" />
            {{ t(`section.${section.name}.title`) }}
        </ULink>
    </nav>
</template>
