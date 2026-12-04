import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { Resend } from 'resend';
import { handleContact } from '../../lib/email';
import { createRateLimiter } from '../../lib/rate-limit';

export const prerender = false;

const limiter = createRateLimiter({ max: 5, windowMs: 10 * 60 * 1000 });

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const isJson = request.headers.get('content-type')?.includes('application/json') ?? false;
  let body: Record<string, unknown> = {};
  try {
    const parsed = isJson ? await request.json() : Object.fromEntries(await request.formData());
    if (parsed && typeof parsed === 'object') body = parsed as Record<string, unknown>;
  } catch {
    body = {};
  }

  const result = await handleContact(body, {
    allow: () => limiter(clientAddress ?? 'desconhecido', Date.now()),
    send: async (mail) => {
      const key = getSecret('RESEND_API_KEY');
      const from = getSecret('CONTACT_FROM');
      const to = getSecret('CONTACT_TO');
      if (!key || !from || !to) throw new Error('variáveis de envio ausentes');
      const { error } = await new Resend(key).emails.send({ from, to, subject: mail.subject, text: mail.text, replyTo: mail.replyTo });
      if (error) throw new Error(error.message);
    },
  });

  if (!isJson) return redirect(result.status === 200 ? '/obrigado/' : '/contato/?erro=1', 303);
  return new Response(JSON.stringify(result.body), { status: result.status, headers: { 'content-type': 'application/json' } });
};
