<script setup lang="ts">
import type { Talk } from '~/app.types';

defineProps<{ talks?: Talk[] }>();

const dayjs = useDayjs();
</script>

<template>
    <UCard
        :ui="{
            root: 'ring-transparent shadow-md shadow-primary-400',
            body: 'sm:p-2',
        }"
    >
        <UAccordion
            :items="talks"
            labelKey="title"
            :ui="{
                item: 'px-3 data-[state=open]:bg-muted rounded-lg hover:bg-muted border-none sm:data-[state=open]:scale-107 duration-800 ease-in-out data-[state=open]:shadow',
                trigger: 'cursor-pointer',
                content: 'text-sm pb-3 ps-5',
            }"
        >
            <template #trailing="{ item }">
                <div class="ms-auto text-end italic font-light">
                    {{ item.location }} ({{ dayjs(item.start).year() }})
                </div>
            </template>

            <template #content="{ item }">
                <template v-for="(data, index) in [
                        {
                            value: item.event,
                            icon: 'material-symbols:badge-outline',
                        },
                        {
                            value: item.organization,
                            icon: 'codicon:organization',
                        }
                    ]" :key="index"
                >
                    <div v-if="!!data.value" class="flex gap-2 items-center">
                        <UIcon :name="data.icon" class="text-primary-500/70" />
                        {{ data.value }}
                    </div>
                </template>
            </template>
        </UAccordion>
    </UCard>
</template>
