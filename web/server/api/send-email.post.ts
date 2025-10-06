import { createTransport } from 'nodemailer';
import dayjs from 'dayjs';
import { render } from '@vue-email/render';
import SharedEmailTemplate from '@/components/Shared/Email/Template.vue';

function renderEmail(fields: FormFields, version: 'html' | 'text') {
    return render(
        SharedEmailTemplate,
        {
            title: fields.title,
            email: fields.address,
            subject: fields.subject,
            body: fields.body,
            timestamp: dayjs().format('YYYY-MM-DD, HH:mm:ss ([GMT]Z)'),
        },
        {
            pretty: version === 'html',
            plainText: version === 'text',
        },
    );
}

export default defineEventHandler(async (event) => {
    const body = await readBody<FormFields>(event);

    if (!body.consent) {
        return createError({
            statusCode: 400,
            message: 'Consent needed',
        });
    }

    const { nodemailer } = useRuntimeConfig();
    const transport = createTransport(nodemailer.smtp);

    return transport.sendMail({
        ...nodemailer.envelope,
        replyTo: body.address,
        subject: body.subject,
        html: await renderEmail(body, 'html'),
        text: await renderEmail(body, 'text'),
    });
});
