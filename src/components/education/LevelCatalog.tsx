// BSU-Content-Stage2
"use client";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { translateContent } from "@/lib/content-translations";
import type { ProgramRecord, ProgramLevel } from "@/lib/program-data";

type L = "ru" | "ky" | "en" | "zh-CN";
const ui = {
 ru:{intro:"Образовательные программы БГУ", count:"Программ в каталоге", faculty:"Подразделение", code:"Код", duration:"Срок обучения", no:"В каталоге пока нет программ этого уровня.", check:"Каталог перенесён из открытых материалов БГУ. Сроки и условия уточняйте в приёмной комиссии.", more:"Подробнее", all:"Все программы", admission:"Поступление"},
 ky:{intro:"БМУнун билим берүү программалары",count:"Каталогдогу программалар",faculty:"Бөлүм",code:"Код",duration:"Окуу мөөнөтү",no:"Бул деңгээл боюнча азырынча программа жок.",check:"Маалымат алдын ала берилген. Окуу шарттарын кабыл алуу комиссиясынан тактаңыз.",more:"Кененирээк",all:"Бардык программалар",admission:"Кабыл алуу"},
 en:{intro:"BSU academic programs",count:"Listed programs",faculty:"Faculty",code:"Code",duration:"Duration",no:"No programs for this level are currently listed.",check:"This catalogue uses preliminary BSU source material; confirm admissions details with the university.",more:"Details",all:"All programs",admission:"Admissions"},
 "zh-CN":{intro:"大学专业目录",count:"专业数量",faculty:"学院",code:"代码",duration:"学制",no:"当前目录暂无此级别的专业。",check:"目录资料尚待核对，入学条件请向大学确认。",more:"详情",all:"所有专业",admission:"招生"}
} as const;
const headings:Record<ProgramLevel,Record<L,string>> = {
 "Бакалавриат":{ru:"Бакалавриат",ky:"Бакалавриат",en:"Bachelor's programs","zh-CN":"本科专业"},
 "Магистратура":{ru:"Магистратура",ky:"Магистратура",en:"Master's programs","zh-CN":"硕士专业"},
 "PhD":{ru:"Докторантура PhD",ky:"PhD докторантурасы",en:"PhD programs","zh-CN":"博士专业"}
};
export default function LevelCatalog({ level, programs }: {level:ProgramLevel;programs:ProgramRecord[]}) {
 const {locale}=useLocale();const t=ui[locale];
 const items=programs.filter(p=>p.level===level);
 return <main className="min-h-[65vh] bg-[#f5f7fb] text-slate-900">
 <section className="bg-[#204774] px-5 py-16 text-white"><div className="mx-auto max-w-7xl"><Link href="/education" className="text-sm text-blue-100">{locale==="ru"?"Образование":"Education"}</Link><h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">{headings[level][locale]}</h1><p className="mt-4 text-blue-100">{t.intro}</p></div></section>
 <section className="mx-auto max-w-7xl px-5 py-12"><p className="mb-6 font-semibold text-[#204774]">{t.count}: {items.length}</p>
 {items.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map(p=><article key={p.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-[#204774]">{translateContent(p.title,locale)}</h2><p className="mt-3 text-sm text-slate-600">{t.faculty}: {translateContent(p.facultyName,locale)}</p>{p.code&&<p className="mt-2 text-sm text-slate-600">{t.code}: {p.code}</p>}{p.duration&&<p className="mt-2 text-sm text-slate-600">{t.duration}: {translateContent(p.duration,locale)}</p>}{p.profile&&<p className="mt-2 text-sm text-slate-600">{translateContent(p.profile,locale)}</p>}<Link className="mt-auto pt-6 font-semibold text-[#204774] underline" href={`/programs/${p.slug}`}>{t.more}</Link></article>)}</div>:<p className="rounded-xl bg-white p-7">{t.no}</p>}
 <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-slate-700"><p>{t.check}</p><div className="mt-4 flex flex-wrap gap-5"><Link className="font-semibold underline" href="/programs">{t.all}</Link><Link className="font-semibold underline" href="/admissions">{t.admission}</Link></div></div></section></main>;
}
