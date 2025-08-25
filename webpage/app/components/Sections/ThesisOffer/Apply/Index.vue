<script setup lang="ts">
const { thesisTitle } = defineProps<{
    thesisTitle: string;
}>();

const { t } = useI18n();

const open = ref(false);
const emailState = ref<ApplyEmail>({
    address: '',
    consent: false,
});

function close() {
    open.value = false;
    setTimeout(
        () => emailState.value.error = void 0,
        500,
    );
}
</script>

<template>
    <UModal
        v-model:open="open"
        :title="t('form.apply.title')"
        :ui="{
            content: 'bg-primary-50',
            header: 'border-b-0',
            body: 'flex flex-col gap-4',
        }"
    >
        <UButton
            size="xs"
            class="rounded-full cursor-pointer"
            :label="t('message.apply')"
        />

        <template #body>
            <SectionsThesisOfferApplyForm v-if="emailState.error === undefined" v-model="emailState" :thesis-title="thesisTitle" />
            <SectionsThesisOfferApplySubmitted v-else :error="emailState.error" @close="close" />
        </template>
    </UModal>
</template>