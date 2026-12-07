// BSU-Content-Stage2
"use client";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Entry, SectionName } from "@/lib/integrated-index";

type Locale = "ru" | "ky" | "en" | "zh-CN";
const copy = {
 ru:{research:"Научные исследования",mobility:"Академическая мобильность",researchIntro:"Публикации и материалы по исследовательской деятельности из архива БГУ",mobilityIntro:"Материалы об академических обменах и мобильности из архива БГУ",empty:"Подтверждённые публикации по этой теме пока не найдены в импортированном каталоге.",note:"Материалы перенесены из архива и требуют редакционной проверки актуальности.",open:"Читать материал",allScience:"Научный раздел",allInternational:"Международное сотрудничество"},
 ky:{research:"Илимий изилдөөлөр",mobility:"Академиялык мобилдүүлүк",researchIntro:"БМУнун архивиндеги илимий ишмердүүлүк жөнүндө материалдар",mobilityIntro:"БМУнун архивиндеги академиялык алмашуу тууралуу материалдар",empty:"Бул тема боюнча текшерилген материалдар азырынча табылган жок.",note:"Архив материалдарынын актуалдуулугун текшерүү керек.",open:"Материалды окуу",allScience:"Илим",allInternational:"Эл аралык кызматташтык"},
 en:{research:"Research projects",mobility:"Academic mobility",researchIntro:"Research publications and resources from the BSU archive",mobilityIntro:"Academic exchange and mobility resources from the BSU archive",empty:"No verified archive records for this topic were identified.",note:"Imported archival materials require editorial verification.",open:"Read resource",allScience:"Research",allInternational:"International cooperation"},
 "zh-CN":{research:"科研项目",mobility:"学术交流",researchIntro:"大学档案中的科研资料",mobilityIntro:"大学档案中的学术交流资料",empty:"目前未找到经核实的相关档案资料。",note:"档案资料尚需核对时效性。",open:"查看资料",allScience:"科研",allInternational:"国际合作"}
} as const;
export default function ArchiveTopic({topic,entries,section}:{topic:"research"|"mobility";entries:Entry[];section:SectionName}){
 const {locale}=useLocale();const t=copy[locale];
 return <main className="min-h-[65vh] bg-[#f5f7fb] text-slate-900"><section className="bg-[#204774] px-5 py-16 text-white"><div className="mx-auto max-w-7xl"><h1 className="text-4xl font-extrabold sm:text-5xl">{t[topic]}</h1><p className="mt-4 max-w-3xl text-blue-100">{topic==="research"?t.researchIntro:t.mobilityIntro}</p></div></section><section className="mx-auto max-w-7xl px-5 py-12">{entries.length?<div className="grid gap-5 md:grid-cols-2">{entries.map(e=><article key={e.id} className="rounded-2xl border bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-[#204774]">{e.titles[locale]||e.titles.ru||e.title}</h2><Link className="mt-5 inline-block font-semibold text-[#204774] underline" href={`/${section}/content/${e.variants[locale]||e.id}`}>{t.open}</Link></article>)}</div>:<p className="rounded-xl bg-white p-6">{t.empty}</p>}<p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm">{t.note}</p><Link className="mt-5 inline-block font-semibold text-[#204774] underline" href={topic==="research"?"/science":"/international"}>{topic==="research"?t.allScience:t.allInternational}</Link></section></main>;
}
