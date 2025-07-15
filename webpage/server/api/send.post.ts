import { CreateEmailResponse, Resend } from 'resend';
import { resendApiKey, emailRecipient } from '~/env';

const resend = new Resend(resendApiKey);

export default defineEventHandler(async (event): Promise<CreateEmailResponse> => {
    const {
        from,
        subject,
        body,
    } = await readBody<EmailState>(event);

    return await resend.emails.send({
        from,
        to: [emailRecipient],
        subject,
        html: body,
    });
});