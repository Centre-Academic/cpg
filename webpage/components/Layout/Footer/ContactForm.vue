<script setup lang="ts">
import type { EmailState } from '~/app.types';
import type { CreateEmailResponse } from 'resend';
import type { FormSubmitEvent } from '@nuxt/ui';
import { object, string } from 'yup';

const { t } = useI18n();

const success = ref(false);
const state = defineModel<EmailState>({ required: true });

const schema = object({
    from: string().email(t('form.invalidEmail')).required(t('form.requiredField')),
    subject: string().required(t('form.requiredField')),
    content: string().required(t('form.requiredField')),
});

async function sendEmail(data: EmailState) {
    const response = await $fetch<Promise<CreateEmailResponse>>('/api/send', {
        method: 'POST',
        body: data,
    });

    return response.error;
}

async function manageEmailSending(event: FormSubmitEvent<EmailState>) {
    const error = await sendEmail(event.data);

    if (error) {
        // manage error
        return;
    }

    success.value = true;
    state.value = {
        from: '',
        subject: '',
        content: '',
    };
}
</script>

<template>
    <div v-if="success">
success
    </div>
    <UForm
        v-else
        :schema="schema"
        :state="state"
        @submit="manageEmailSending"
        class="flex flex-col gap-4 p-4 bg-primary-50 rounded-md"
    >
        <UFormField :label="t('form.from')" name="email" required>
            <UInput v-model="state.from" class="w-full" />
        </UFormField>

        <UFormField :label="t('form.subject')" name="subject" required>
            <UInput v-model="state.subject" type="text" class="w-full" />
        </UFormField>

        <UFormField :label="t('form.content')" name="content" required>
            <UTextarea v-model="state.content" class="w-full" />
        </UFormField>

        <UButton type="submit" class="self-end">
            Submit
        </UButton>
    </UForm>
</template>

