import type { FetchError } from 'ofetch';
import type { ModelRef } from 'vue';

export const useSendEmail = (state: ModelRef<FormState>) => {
    return async () => {
        try {
            await $fetch('/api/send-email', {
                method: 'POST',
                body: state.value.fields,
            });

            state.value.reset();
            state.value.error = false;
        } catch (error) {
            const { statusCode, data } = error as FetchError;

            if (statusCode === 400 && data.message === 'Consent needed') {
                state.value.fields.consent = false;
                return clearError();
            }

            state.value.error = true;
        }
    };
};
