<script setup lang="ts">
import type { SupervisedThesis } from '#shared/types/content';

const { supervisors } = defineProps<SupervisedThesis>();

const dayjs = useDayjs();
const { t, locale } = useI18n();
dayjsLocale(locale.value);
const { icons } = useAppConfig();
const { doctorName } = useNameVariants();

const supervisorsWithoutMe = computed(() => supervisors.filter(s => s !== doctorName));
const commaSeparatedSupervisors = computed(() => supervisorsWithoutMe.value.join(', ').replace('/, ([^,]*$)/', ` ${t('message.and')} `));

const supervisedThesisIcons: Record<string, string> = {
    manuscript: icons.bookOpen,
    code: icons.code,
};

async function dayjsLocale(locale: string) {
    switch (locale) {
        case 'en':
            await import('dayjs/locale/en');
            break;
        case 'ca':
            await import('dayjs/locale/ca');
            break;
    }

    dayjs.locale(locale);
}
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
                <div>
                    <span class="font-semibold">{{ title }}</span> ({{ dayjs(defenseDate).format('MMMM YYYY') }})
                </div>
                <div class="text-sm">
                    <template v-if="supervisorsWithoutMe.length > 0">
                        {{ t('message.cosupervisedWith', { supervisors: commaSeparatedSupervisors }) }}
                    </template>
                    <template v-if="supervisorsWithoutMe.length > 0 && !!university">, </template>
                    <span class="italic">{{ university }}</span>
                </div>
            </div>

            <template #content>
                <div class="font-semibold">{{ t('message.abstract') }}</div>
                <USeparator />
                <SharedPortableText :text-block="abstract" format="tech" />
            </template>
        </UCollapsible>

        <div class="flex flex-row justify-end gap-2">
            <UButton
                v-for="({ source, url }, index) in links"
                :key="index"
                :icon="supervisedThesisIcons[source]"
                size="xl"
                variant="soft"
                class="p-1.5 rounded-full"
                :class="`order-${Object.keys(supervisedThesisIcons).indexOf(source) + 1}`"
                :to="url"
                target="_blank"
            />
            <UBadge size="md" variant="soft" class="rounded-full order-last">{{ t(`message.${degree}Thesis`) }}</UBadge>
        </div>
    </UCard>
</template>
