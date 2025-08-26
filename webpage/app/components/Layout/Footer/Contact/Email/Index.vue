<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { icons } = useAppConfig();
const { t } = useI18n();
const { sm } = useBreakpoints(breakpointsTailwind);

const initializeEmailFields: () => EmailFields = () => ({
    address: '',
    subject: '',
    title: 'Contact form email received',
    body: '',
    consent: false,
});
const emailState = ref<EmailState>({
    fields: initializeEmailFields(),
    reset: function() {
        this.fields = initializeEmailFields();
    },
});

const openedEmailForm = ref(false);

function close() {
    openedEmailForm.value = false;
    setTimeout(
        () => emailState.value.error = undefined,
        500,
    );
}

const headerElement = ref<HTMLElement>();

if (import.meta.client && !sm.value) {
    headerElement.value = document.getElementsByTagName('footer')[0];
}
</script>

<template>
    <UPopover
        v-model:open="openedEmailForm"
        :reference="headerElement"
        class="order-last"
        :ui="{
            content: 'w-[90vw] sm:w-lg bg-primary-50 p-4 flex flex-col gap-2',
        }"
    >
        <UButton
            :title="t('message.labelEmail')"
            :icon="icons.envelope"
            size="xl"
            variant="link"
            class="cursor-pointer text-3xl hover:text-primary-400 order-5"
            :class="openedEmailForm && 'text-primary-400'"
        />

        <template #content>
            <div class="flex justify-between">
                <h3 class="font-medium text-xl">{{ t('form.title') }}</h3>
                <UButton
                    variant="link"
                    :icon="icons.close"
                    size="xl"
                    class="p-0 cursor-pointer"
                    @click="close"
                />
            </div>

            <LayoutFooterContactEmailForm v-if="emailState.error === undefined" v-model="emailState" />
            <LayoutFooterContactEmailSubmitted v-else :error="emailState.error" @close="close" />
        </template>
    </UPopover>
</template>
