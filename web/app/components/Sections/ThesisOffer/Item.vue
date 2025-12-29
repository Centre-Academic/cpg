<script setup lang="ts">
import type { ThesisOffer } from '#shared/types/content';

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
                <SharedPortableText :text-block="abstract" format="tech" />
            </template>
        </UCollapsible>

        <div class="flex flex-row justify-end items-center gap-2">
            <span class="text-sm">{{ t('message.aimedAt') }}:</span>
            <UBadge
                v-for="(degree, index) in degrees"
                :key="index"
                size="md"
                variant="soft"
                class="rounded-full"
            >{{ t(`message.${degree}`) }}</UBadge>
            <SectionsThesisOfferApply :thesis-title="title" />
        </div>
    </UCard>
</template>
