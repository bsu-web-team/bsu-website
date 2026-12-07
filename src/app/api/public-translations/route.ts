import { NextResponse } from "next/server";

const locales = new Set(["ru", "ky", "en", "zh-CN"]);
// This public endpoint does not forward cookies or authentication headers.
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const locale = query.get("locale") ?? "ru";
  const namespace = query.get("namespace") ?? "ui";
  if (!locales.has(locale) || namespace !== "ui") {
    return NextResponse.json({ error: "Unsupported locale or namespace" }, {status: 400});
  }

  // Production MUST set an accessible server-to-server API base URL.
  // Do not leak or expose this address to the browser.
  const configured = process.env.BSU_PUBLIC_TRANSLATIONS_API_BASE_URL
    || process.env.BSU_ADMIN_API_BASE_URL
    || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8001/api/v1" : "");
  const unavailable = () => NextResponse.json({}, {headers: {"Cache-Control": "no-store"}});
  if (!configured) return unavailable();
  let base: URL;
  try {
    base = new URL(configured);
    if ((base.protocol !== "https:" && !(process.env.NODE_ENV === "development" && base.protocol === "http:" && ["127.0.0.1", "localhost"].includes(base.hostname))) || base.username || base.password || base.hash || base.search) {
      return unavailable();
    }
  } catch {return unavailable();}
  try {
    const url = new URL(base.toString().replace(/\/$/, "") + "/translations/public");
    url.searchParams.set("namespace", "ui");
    url.searchParams.set("locale", locale);
    const response = await fetch(url, {cache: "no-store", signal: AbortSignal.timeout(5000)});
    if (!response.ok) return unavailable();
    const value: unknown = await response.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) return unavailable();
    const filtered: Record<string, string> = {};
    for (const [key, text] of Object.entries(value)) {
      if (/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,249}$/.test(key) && typeof text === "string" && text.trim()) filtered[key] = text;
    }
    return NextResponse.json(filtered, {headers: {"Cache-Control": "no-store"}});
  } catch {return unavailable();}
}
