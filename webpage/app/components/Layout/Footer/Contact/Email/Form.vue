<script setup lang="ts">
import { object, string, boolean } from 'yup';
import { render } from '@vue-email/render';
import { SharedEmailTemplate } from '#components';

const { t } = useI18n();

const state = defineModel<ContactEmail>({ required: true });
const mail = useMail();

const schema = object({
    address: string().email(t('form.invalidEmail')).required(t('form.requiredField')),
    subject: string().required(t('form.requiredField')),
    body: string().required(t('form.requiredField')),
    consent: boolean().required(t('form.requiredField')).oneOf([true], t('form.requiredConsent')),
});

function renderEmail(version: 'html' | 'text') {
    return render(
        SharedEmailTemplate,
        {
            title: 'Contact form email received',
            email: state.value.address,
            subject: state.value.subject,
            body: state.value.body,
        },
        {
            pretty: version === 'html',
            plainText: version === 'text',
        },
    );
}

async function manageEmailSending() {
    try {
        await mail.send({
            replyTo: state.value.address,
            subject: state.value.subject,
            html: await renderEmail('html'),
            text: await renderEmail('text'),
        });

        state.value = {
            address: '',
            subject: '',
            body: '',
            consent: false,
            error: false,
        };
    } catch (e) { // eslint-disable-line @typescript-eslint/no-unused-vars
        // manage error
        state.value.error = true;
    }
}
</script>

<template>
    <UForm
        :schema="schema"
        :state="state"
        class="flex flex-col gap-4"
        @submit="manageEmailSending"
    >
        <UFormField :label="t('form.address')" name="address" required>
            <UInput v-model="state.address" class="w-full" />
        </UFormField>

        <UFormField :label="t('form.subject')" name="subject" required>
            <UInput v-model="state.subject" type="text" class="w-full" />
        </UFormField>

        <UFormField :label="t('form.body')" name="body" required>
            <UTextarea v-model="state.body" class="w-full" />
        </UFormField>

        <SharedFormConsent v-model="state.consent" />

        <UButton type="submit" class="self-end" loading-auto>
            {{ t('form.submit') }}
        </UButton>
    </UForm>
</template>

