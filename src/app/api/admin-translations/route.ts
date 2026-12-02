import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminApiBase, adminAccessEnabled, allowedOrigin, SESSION_COOKIE } from "@/lib/admin-session";

export async function GET(request: Request) {
  const namespace = new URL(request.url).searchParams.get("namespace") ?? "";
  return forward("GET", `admin${namespace ? `?namespace=${encodeURIComponent(namespace)}` : ""}`);
}
export async function POST(request: Request) {
  if (!allowedOrigin(request)) return NextResponse.json({ error: "Неверный источник" }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Некорректное тело" }, { status: 400 });
  const { action, ...rest } = body as Record<string, unknown>;
  if (action !== "save" && action !== "translate") return NextResponse.json({ error: "Неизвестная операция" }, { status: 400 });
  return forward("POST", action === "save" ? "admin" : "auto", rest);
}
async function forward(method: "GET" | "POST", path: string, body?: unknown) {
  if (!adminAccessEnabled()) return NextResponse.json({ error: "Недоступно" }, { status: 404 });
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: "Нужен вход" }, { status: 401 });
  try {
    const response = await fetch(`${adminApiBase()}/translations/${path}`, {
      method, cache: "no-store", signal: AbortSignal.timeout(45000),
      headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const data: unknown = await response.json().catch(() => ({ error: `Backend HTTP ${response.status}` }));
    const answer = NextResponse.json(data, { status: response.status });
    answer.headers.set("Cache-Control", "no-store");
    return answer;
  } catch { return NextResponse.json({ error: "Backend переводов недоступен" }, { status: 502 }); }
}
