<script setup lang="ts">
import { object, string, boolean } from 'yup';
import { render } from '@vue-email/render';
import { SharedEmailTemplate } from '#components';

const { thesisTitle } = defineProps<{
    thesisTitle: string;
}>();

const { t } = useI18n();

const state = defineModel<ApplyEmail>({ required: true });
const mail = useMail();

const schema = object({
    address: string().email(t('form.invalidEmail')).required(t('form.requiredField')),
    consent: boolean().required(t('form.requiredField')).oneOf([true], t('form.requiredConsent')),
});

function renderEmail(version: 'html' | 'text') {
    return render(
        SharedEmailTemplate,
        {
            title: t('form.apply.subject'),
            email: state.value.address,
            subject: t('form.apply.subject'),
            body: t('form.apply.body', { thesisTitle }),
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
            subject: t('form.apply.subject'),
            html: await renderEmail('html'),
            text: await renderEmail('text'),
        });

        state.value = {
            address: '',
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
    <i18n-t keypath="form.apply.info" tag="div">
        <template #thesisTitle>
            <span class="italic font-semibold">{{ thesisTitle }}</span>
        </template>
    </i18n-t>
    <UForm
        :schema="schema"
        :state="state"
        class="flex flex-col gap-4"
        @submit="manageEmailSending"
    >
        <UFormField :label="t('form.address')" name="address" required>
            <UInput v-model="state.address" class="w-full" />
        </UFormField>

        <SharedFormConsent v-model="state.consent" />

        <UButton type="submit" class="self-end" loading-auto>
            {{ t('form.submit') }}
        </UButton>
    </UForm>
</template>

