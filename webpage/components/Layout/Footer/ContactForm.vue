<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import { object, string } from 'yup';

const { t } = useI18n();

const success = ref(false);
const state = defineModel<EmailState>({ required: true });
const mail = useMail();

const schema = object({
    from: string().email(t('form.invalidEmail')).required(t('form.requiredField')),
    subject: string().required(t('form.requiredField')),
    body: string().required(t('form.requiredField')),
});

async function manageEmailSending(event: FormSubmitEvent<EmailState>) {
    try {
        await mail.send({
            from: event.data.from,
            subject: event.data.subject,
            text: event.data.body,
        });

        success.value = true;
        state.value = {
            from: '',
            subject: '',
            body: '',
        };
    } catch (e) {
        // manage error
    }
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

        <UFormField :label="t('form.body')" name="body" required>
            <UTextarea v-model="state.body" class="w-full" />
        </UFormField>

        <UButton type="submit" class="self-end">
            {{ t('form.submit') }}
        </UButton>
    </UForm>
</template>

