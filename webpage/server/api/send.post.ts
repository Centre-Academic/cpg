import { CreateEmailResponse, Resend } from 'resend';
import { resendApiKey } from '~/env';

const resend = new Resend(resendApiKey);

export default defineEventHandler(async (event): Promise<CreateEmailResponse> => {
    const {
        from,
        subject,
        content,
    } = await readBody(event);

    return await resend.emails.send({
        from,
        to: ['natalia.cavi@gmail.com'],
        subject,
        html: content,
    });
});