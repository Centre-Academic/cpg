<script setup lang="ts">
const { icons } = useAppConfig();
const { t } = useI18n();
const openedEmailForm = ref(false);

const emailState = ref<ContactEmail>({
    address: '',
    subject: '',
    body: '',
});

function close() {
    openedEmailForm.value = false;
    setTimeout(
        () => emailState.value.error = undefined,
        500,
    );
}
</script>

<template>
    <UPopover
        v-model:open="openedEmailForm"
        :content="{
            side: 'top',
            align: 'end',
        }"
        class="order-last"
        :ui="{
            content: 'w-lg bg-primary-50 p-4 flex flex-col gap-2',
        }"
    >
        <UButton
            :title="t('message.labelEmail')"
            :icon="icons.envelope"
            size="xl"
            variant="link"
            class="cursor-pointer text-xl sm:text-3xl hover:text-primary-400 order-5"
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

            <LayoutFooterContactForm v-if="emailState.error === undefined" v-model="emailState" />
            <LayoutFooterContactSubmitted v-else :error="emailState.error" @close="close" />
        </template>
    </UPopover>
</template>
