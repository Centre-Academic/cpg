<script setup lang="ts">
defineProps<{ talks?: Talk[] }>();

const dayjs = useDayjs();
const { t } = useI18n();
const { icons } = useAppConfig();
</script>

<template>
    <UCard
        :ui="{
            body: 'sm:p-2 p-2',
        }"
    >
        <UAccordion
            :items="talks"
            label-key="title"
            :ui="{
                root: 'flex flex-col gap-1',
                item: 'px-3 data-[state=open]:bg-muted rounded-lg hover:bg-muted border-none duration-800 ease-in-out data-[state=open]:shadow',
                trigger: 'cursor-pointer',
                content: 'text-sm pb-3 ps-5',
            }"
        >
            <template #trailing="{ item }">
                <div class="ms-auto text-end italic font-light">
                    {{ item.location }} ({{ dayjs(item.date).year() }})
                </div>
            </template>

            <template #content="{ item }">
                <div v-if="!!item.event" class="flex gap-2 items-center">
                    <UIcon :name="icons.badge" class="text-primary-500/70" />
                    {{ item.event }}
                </div>
                <div v-if="!!item.organiser" class="flex gap-2 items-center">
                    <UIcon :name="icons.crew" class="text-primary-500/70" />
                    {{ item.organiser }}
                </div>
                <div v-if="!!item.url" class="flex gap-2 items-center">
                    <UIcon :name="icons.link" class="text-primary-500/70" />
                    <ULink :to="item.url" target="_blank">
                        {{ t('message.officialSource') }}
                    </ULink> 
                </div>
            </template>
        </UAccordion>
    </UCard>
</template>
