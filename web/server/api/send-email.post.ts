import { createTransport } from 'nodemailer';
import dayjs from 'dayjs';
import type { FormFields } from '#shared/types/app';

function renderEmail(fields: FormFields) {
  return renderEmailComponent(
    'UserContact',
    {
      title: fields.title,
      email: fields.address,
      subject: fields.subject,
      body: fields.body,
      timestamp: dayjs().format('YYYY-MM-DD, HH:mm:ss ([GMT]Z)'),
    },
    { plainText: true },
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

  const { html, text } = await renderEmail(body);

  const { nodemailer } = useRuntimeConfig();
  const transport = createTransport(nodemailer.smtp);

  return transport.sendMail({
    ...nodemailer.envelope,
    replyTo: body.address,
    subject: body.subject,
    html,
    text,
  });
});
