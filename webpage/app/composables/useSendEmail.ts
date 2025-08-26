import type { ModelRef } from 'vue';
import { render } from '@vue-email/render';
import { SharedEmailTemplate } from '#components';

export const useSendEmail = (state: ModelRef<EmailState>) => {
    const mail = useMail();

    function renderEmail(version: 'html' | 'text') {
        return render(
            SharedEmailTemplate,
            {
                title: state.value.fields.title,
                email: state.value.fields.address,
                subject: state.value.fields.subject,
                body: state.value.fields.body,
            },
            {
                pretty: version === 'html',
                plainText: version === 'text',
            },
        );
    }

    return async () => {
        try {
            await mail.send({
                replyTo: state.value.fields.address,
                subject: state.value.fields.subject,
                html: await renderEmail('html'),
                text: await renderEmail('text'),
            });

            state.value.reset();
            state.value.error = false;
        } catch (e) { // eslint-disable-line @typescript-eslint/no-unused-vars
            // manage error
            state.value.error = true;
        }
    };
};
