"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Locale = "ru" | "ky" | "en" | "zh-CN";
type Entry = { namespace: string; key: string; locale: Locale; text: string; status: "draft" | "approved" };
const LANGUAGES: { code: Locale; label: string }[] = [
  { code:"ru", label:"Русский" },{ code:"ky",label:"Кыргызский" },
  { code:"en",label:"English" },{ code:"zh-CN",label:"中文" },
];
const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none";
export default function TranslationsWorkspace() {
  const [entries,setEntries] = useState<Entry[]>([]);
  const [namespace,setNamespace] = useState("news");
  const [key,setKey] = useState("");
  const [locale,setLocale] = useState<Locale>("ru");
  const [text,setText] = useState("");
  const [sourceText,setSourceText] = useState("");
  const [notice,setNotice] = useState("");
  const [busy,setBusy] = useState(false);
  const fetchEntries = useCallback(async (): Promise<Entry[]> => {
    const response = await fetch("/api/admin-translations", {cache:"no-store"});
    const data: unknown = await response.json();
    if (!response.ok || !Array.isArray(data)) throw new Error("Не удалось загрузить каталог переводов");
    return data as Entry[];
  }, []);
  const load = useCallback(async () => { setEntries(await fetchEntries()); }, [fetchEntries]);
  useEffect(() => {
    // State is set in promise callbacks (not synchronously in the effect); ignored after unmount.
    let active = true;
    fetchEntries().then(data => { if (active) setEntries(data); }).catch(e => { if (active) setNotice(String(e)); });
    return () => { active = false; };
  }, [fetchEntries]);
  async function action(type:"save"|"translate", approve=false) {
    setBusy(true);setNotice("");
    try {
      const payload = type === "save"
        ? {action:type,namespace,key,locale,text,approve}
        : {action:type,source:"ru",target:locale,text:sourceText};
      const response = await fetch("/api/admin-translations", {
        method:"POST", headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail ?? data.error ?? `HTTP ${response.status}`);
      if (type === "translate") {
        setText(data.translatedText);
        setNotice("Черновой перевод получен. Проверьте имена и смысл, затем сохраните.");
      } else {
        setNotice(approve ? "Перевод утверждён и доступен для публичного API" : "Черновик сохранён");
        await load();
      }
    } catch (error) {setNotice(error instanceof Error?error.message:"Ошибка запроса");}
    finally {setBusy(false);}
  }
  const grouped = new Map<string,Entry[]>();
  for (const entry of entries) {
    const id=`${entry.namespace}.${entry.key}`;
    grouped.set(id,[...(grouped.get(id)??[]),entry]);
  }
  return <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
    <div className="mx-auto max-w-5xl space-y-6">
      <header><Link className="text-sm text-blue-700" href="/admin">← Панель ЦЦР</Link>
        <h1 className="mt-3 text-3xl font-bold">Переводы сайта БГУ</h1>
        <p className="mt-2 text-slate-600">Каталог вне исходного кода · RU / KY / EN / 中文</p></header>
      {notice && <p role="status" className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm">{notice}</p>}
      <section className="space-y-4 rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Создать или изменить текст</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Раздел (например, news, home, menu)<input className={`${input} mt-1`} value={namespace} onChange={e=>setNamespace(e.target.value)}/></label>
          <label className="text-sm">Ключ (например, rector.title)<input className={`${input} mt-1`} value={key} onChange={e=>setKey(e.target.value)}/></label>
        </div>
        <label className="block text-sm">Язык<select className={`${input} mt-1`} value={locale} onChange={e=>setLocale(e.target.value as Locale)}>{LANGUAGES.map(x=><option key={x.code} value={x.code}>{x.label}</option>)}</select></label>
        <label className="block text-sm">Русский оригинал (для автоперевода)<textarea className={`${input} mt-1`} rows={3} value={sourceText} onChange={e=>setSourceText(e.target.value)}/></label>
        <label className="block text-sm">Редактируемый перевод<textarea className={`${input} mt-1`} rows={5} value={text} onChange={e=>setText(e.target.value)}/></label>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-lg bg-blue-700 px-4 py-2 text-white disabled:opacity-50" disabled={busy||!sourceText.trim()||locale==="ru"} onClick={()=>void action("translate")}>Автоперевод</button>
          <button type="button" className="rounded-lg border px-4 py-2 disabled:opacity-50" disabled={busy||!namespace.trim()||!key.trim()||!text.trim()} onClick={()=>void action("save")}>Сохранить черновик</button>
          <button type="button" className="rounded-lg bg-green-700 px-4 py-2 text-white disabled:opacity-50" disabled={busy||!namespace.trim()||!key.trim()||!text.trim()} onClick={()=>void action("save",true)}>Утвердить</button>
        </div>
        <p className="text-xs text-slate-500">Автоперевод доступен после настройки LibreTranslate API на сервере. Он не утверждается автоматически. Старые тексты не удалены.</p>
      </section>
      <section className="rounded-2xl border bg-white p-6"><h2 className="mb-3 text-lg font-semibold">Сохранённые переводы ({entries.length})</h2>
        <div className="max-h-[550px] space-y-2 overflow-y-auto">{[...grouped.entries()].map(([id,translations])=><div key={id} className="rounded-lg border p-3"><p className="font-mono text-xs font-bold">{id}</p><div className="mt-2 flex flex-wrap gap-2">{translations.map(entry=><button type="button" key={entry.locale} className="rounded-md border px-3 py-1 text-xs hover:bg-blue-50" onClick={()=>{setNamespace(entry.namespace);setKey(entry.key);setLocale(entry.locale);setText(entry.text);window.scrollTo({top:0,behavior:"smooth"});}}>{entry.locale} · {entry.status==="approved"?"утверждён":"черновик"}</button>)}</div></div>)}
          {!entries.length && <p className="text-sm text-slate-500">Пока нет записей. Добавьте первый текст.</p>}</div>
      </section>
    </div>
  </main>;
}
