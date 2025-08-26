<script setup lang="ts">
import { object, string, boolean } from 'yup';

defineProps<{
    thesisTitle: string;
}>();

const state = defineModel<EmailState>({ required: true });

const { t } = useI18n();
const sendEmail = useSendEmail(state);

const schema = object({
    address: string().email(t('form.invalidEmail')).required(t('form.requiredField')),
    consent: boolean().required(t('form.requiredField')).oneOf([true], t('form.requiredConsent')),
});
</script>

<template>
    <i18n-t keypath="form.apply.info" tag="div" scope="global">
        <template #thesisTitle>
            <span class="italic font-semibold">{{ thesisTitle }}</span>
        </template>
    </i18n-t>
    <UForm
        :schema="schema"
        :state="state.fields"
        class="flex flex-col gap-4"
        @submit="sendEmail"
    >
        <UFormField :label="t('form.address')" name="address" required>
            <UInput v-model="state.fields.address" class="w-full" />
        </UFormField>

        <SharedFormConsent v-model="state.fields.consent" />

        <UButton type="submit" class="self-end" loading-auto>
            {{ t('form.submit') }}
        </UButton>
    </UForm>
</template>

