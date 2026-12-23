import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "استشارة عامة").trim();
    const message = String(body?.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "يرجى إدخال الاسم بالكامل." },
        { status: 400 }
      );
    }
    if (!/^[\d+\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, error: "يرجى إدخال رقم هاتف أو واتساب صحيح." },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "يرجى إدخال بريد إلكتروني صحيح." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "info@kayanmedia.com";

    if (resendKey) {
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Kayan Media <onboarding@resend.dev>",
          to: [toEmail],
          subject: `طلب جديد من الموقع: ${service} — ${name}`,
          text: [
            `الاسم: ${name}`,
            `الهاتف: ${phone}`,
            email ? `البريد: ${email}` : null,
            `الخدمة: ${service}`,
            `الرسالة: ${message || "لا توجد تفاصيل إضافية."}`,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      if (!resp.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "تعذر إرسال الرسالة عبر البريد حالياً. يمكنك إرسالها فوراً عبر واتساب أو الاتصال بنا.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveredByEmail: true,
        message: "وصلتنا رسالتك بنجاح إلى بريد الشركة. نسعد بالرد عليك خلال ساعات العمل الرسمية: السبت – الخميس من 9:00 صباحاً حتى 6:00 مساءً.",
      });
    }

    // Honest fallback when email API key is not configured — never pretend an email was delivered
    return NextResponse.json({
      ok: true,
      deliveredByEmail: false,
      message:
        "لضمان أسرع رد ومتابعة مباشرة مع مستشارنا، أرسل بياناتك الآن بضغطة واحدة عبر واتساب أو اتصل بنا مباشرةً — نسعد بالرد عليك خلال ساعات العمل الرسمية.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى." },
      { status: 500 }
    );
  }
}
