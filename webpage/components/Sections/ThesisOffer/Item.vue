<script setup lang="ts">
import type { ThesisOffer } from '@/shared/types/content';

const { supervisors } = defineProps<ThesisOffer>();

const { t } = useI18n();
const { doctorName } = useNameVariants();

const supervisorsWithoutMe = computed(() => supervisors.filter(s => s !== doctorName));
const commaSeparatedSupervisors = computed(() => supervisorsWithoutMe.value.join(', ').replace('/, ([^,]*$)/', ` ${t('message.and')} `));
</script>

<template>
    <UCard
        :ui="{
            body: 'gap-3',
        }"
    >
        <UCollapsible
            :ui="{
                content: 'flex flex-col gap-1',
            }"
        >
            <div class="cursor-pointer">
                <div class="font-semibold">
                    {{ title }}
                </div>
                <div class="text-sm">
                    {{ studentProfile }}
                </div>
                <div v-if="supervisorsWithoutMe.length > 0" class="italic text-sm">
                    {{ t('message.cosupervisedWith', { supervisors: commaSeparatedSupervisors }) }}
                </div>
            </div>

            <template #content>
                <div class="font-semibold">{{ t('message.abstract') }}</div>
                <USeparator />
                <SharedPortableText :text-block="abstract" />
            </template>
        </UCollapsible>

        <div class="flex flex-row justify-end items-center gap-2">
            <span class="text-sm">{{ t('message.aimedAt') }}:</span>
            <UBadge
                v-for="(type, index) in type"
                :key="index"
                size="md"
                variant="soft"
                class="rounded-full"
            >{{ t(`message.${type}`) }}</UBadge>
            <UModal>
                <UButton
                    size="xs"
                    class="rounded-full cursor-pointer"
                    :label="t('message.apply')"
                />

                <template #content>

                </template>
            </UModal>
        </div>
    </UCard>
</template>
