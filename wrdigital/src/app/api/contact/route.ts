import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schema";
import { site } from "@/lib/content";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Dados inválidos", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (resendApiKey) {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `WR Digital <site@${new URL(site.url).hostname}>`,
        to: site.email,
        reply_to: data.email,
        subject: `Novo contato pelo site — ${data.name} (${data.company})`,
        text: [
          `Nome: ${data.name}`,
          `Empresa: ${data.company}`,
          `Telefone: ${data.phone}`,
          `E-mail: ${data.email}`,
          `Serviço: ${data.service}`,
          "",
          data.message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        { error: "Não foi possível enviar sua mensagem agora. Tente novamente em instantes." },
        { status: 502 }
      );
    }
  } else {
    console.log("[contato] RESEND_API_KEY não configurada. Lead recebido:", data);
  }

  return NextResponse.json({ ok: true });
}
