import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json(
        { error: "TELEGRAM_BOT_TOKEN atau TELEGRAM_CHAT_ID belum diset" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const {
      regu,
      menuTitle,
      sheetLabel,
      itemLabel,
      inspector,
      tanggal,
      catatan,
    } = body;

    const waktuWita =
      new Date().toLocaleString("id-ID", {
        timeZone: "Asia/Makassar",
        hour12: false,
      }) + " WITA";

    const message = [
      "🚨 *PERINGATAN ANOMALI (STATUS POOR / X)*",
      "",
      `• *Regu:* ${regu || "-"}`,
      `• *Checklist:* ${menuTitle || "-"}`,
      `• *Lembar:* ${sheetLabel || "-"}`,
      `• *Unit / Titik:* ${itemLabel || "-"}`,
      `• *Tanggal Form:* ${tanggal || "-"}`,
      `• *Inspector / User:* ${inspector || "-"}`,
      catatan ? `• *Catatan:* ${catatan}` : "",
      `• *Waktu Input:* ${waktuWita}`,
    ]
      .filter(Boolean)
      .join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      return NextResponse.json({ error: errText }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Gagal kirim Telegram" },
      { status: 500 }
    );
  }
}