<script setup lang="ts">
import { object, string, boolean } from 'yup';

const state = defineModel<EmailState>({ required: true });

const { t } = useI18n();
const sendEmail = useSendEmail(state);

const schema = object({
    address: string().email(t('form.invalidEmail')).required(t('form.requiredField')),
    subject: string().required(t('form.requiredField')),
    body: string().required(t('form.requiredField')),
    consent: boolean().required(t('form.requiredField')).oneOf([true], t('form.requiredConsent')),
});
</script>

<template>
    <UForm
        :schema="schema"
        :state="state.fields"
        class="flex flex-col gap-4"
        @submit="sendEmail"
    >
        <UFormField :label="t('form.address')" name="address" required>
            <UInput v-model="state.fields.address" class="w-full" />
        </UFormField>

        <UFormField :label="t('form.subject')" name="subject" required>
            <UInput v-model="state.fields.subject" type="text" class="w-full" />
        </UFormField>

        <UFormField :label="t('form.body')" name="body" required>
            <UTextarea v-model="state.fields.body" class="w-full" />
        </UFormField>

        <SharedFormConsent v-model="state.fields.consent" />

        <UButton type="submit" class="self-end" loading-auto>
            {{ t('form.submit') }}
        </UButton>
    </UForm>
</template>

