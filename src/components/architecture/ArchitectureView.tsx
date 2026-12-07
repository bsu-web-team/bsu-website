// BSU Architecture v1 — Interior v2
"use client";
import Link from "next/link";
import { sectionGuides } from "@/lib/scaffold-guides"; /* BSU_GUIDES_41 */
import InteriorNav from "@/components/interior/InteriorNav";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { SiteEntry } from "@/lib/site-registry";
import {siteRegistry} from "@/lib/site-registry";
// BSU enriched 59 sections: managed by BSU-Fill-All-Sections.py
import { scaffoldContent } from "@/lib/scaffold-content.generated";
const labels={ru:{home:"К карте сайта",draft:"Дополнительную информацию можно уточнить в университете.",sections:"Подразделы",ready:"Перенесённые материалы"},ky:{home:"Сайттын картасына",draft:"Кошумча маалыматты университеттен тактаңыз.",sections:"Бөлүмдөр",ready:"Көчүрүлгөн материалдар"},en:{home:"Site map",draft:"Contact the university for more information.",sections:"Sections",ready:"Imported materials"},"zh-CN":{home:"网站地图",draft:"更多信息请咨询大学。",sections:"子栏目",ready:"已迁移资料"}};
const extraCopy={"ru": {"items": "Материалы по теме", "related": "Связанные разделы", "notice": "Архивные сведения необходимо сверять с действующими документами университета.", "pending": "Подтверждённые материалы для этого раздела пока не привязаны к каталогу. Используйте связанные разделы и общий каталог БГУ.", "back": "Каталог материалов"}, "ky": {"items": "Тиешелүү материалдар", "related": "Байланышкан бөлүмдөр", "notice": "Архивдик маалыматты университеттин учурдагы документтери менен тактоо керек.", "pending": "Бул бөлүм үчүн текшерилген материалдар азырынча байланыштырыла элек. Тиешелүү бөлүмдөрдү жана жалпы каталогду караңыз.", "back": "Материалдар каталогу"}, "en": {"items": "Related materials", "related": "Related sections", "notice": "Archived information should be checked against current university documents.", "pending": "Verified materials have not yet been linked to this section. Browse related sections and the university catalog.", "back": "Materials catalog"}, "zh-CN": {"items": "相关资料", "related": "相关栏目", "notice": "档案信息应与大学现行文件核对。", "pending": "本栏目尚未关联已核实的资料。请浏览相关栏目及大学资料目录。", "back": "资料目录"}} as const;
export default function ArchitectureView({entry,childrenEntries,groups,materialHref}:{entry:SiteEntry;childrenEntries:SiteEntry[];groups?:{entry:SiteEntry;children:SiteEntry[]}[];materialHref?:string}){
 const {locale}=useLocale();const t=labels[locale];const enrichment=scaffoldContent[entry.route];const title=(e:SiteEntry)=>e.titles[locale]??e.titles.ru;
 const cards=(items:SiteEntry[])=><div className="bsu-arch-grid" data-bsu-motion-list>{items.map((e,i)=><Link key={e.route} href={e.route} prefetch={false} className="bsu-arch-card" data-bsu-motion-item><span>{String(i+1).padStart(2,"0")} / BSU</span><strong>{title(e)}</strong><span aria-hidden="true">→</span></Link>)}</div>;
 const guide=sectionGuides[entry.route];
 return <main className="bsu-architecture"><section className="bsu-arch-hero"><div><Link href="/site-map" prefetch={false}>{t.home}</Link><h1>{title(entry)}</h1></div></section>{entry.route!=="/site-map"&&<InteriorNav route={entry.route}/>}{guide&&<section aria-label="Раздел и связанные ресурсы" className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
   <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <p className="text-base leading-7 text-slate-700">{locale==="ru"?guide.ru:locale==="ky"?"Тиешелүү маалымат жана материалдар төмөнкү бөлүмдөрдө берилген.":locale==="en"?"Related information and materials are available in the sections below.":"相关信息和资料请参阅以下栏目。"}</p>
    <h2 className="mt-6 text-lg font-bold text-[#204774]">{locale==="ru"?"Связанные разделы":locale==="ky"?"Тиешелүү бөлүмдөр":locale==="en"?"Related sections":"相关栏目"}</h2>
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{guide.links.map(href=>{const target=siteRegistry.find(e=>e.route===href);return target?<Link key={href} href={href} prefetch={false} className="rounded-xl border border-slate-200 px-4 py-3 font-semibold text-[#204774] hover:border-[#a7864c]">{target.titles[locale]??target.titles.ru} →</Link>:null;})}</div>
   </div>
  </section>}<div className="bsu-arch-body">{groups?groups.map(g=><details key={g.entry.route} className="bsu-interior-index-details"><summary>{title(g.entry)} ({g.children.length+1})</summary>{cards([g.entry,...g.children])}</details>):<>{childrenEntries.length>0&&<section><h2>{t.sections}</h2>{cards(childrenEntries)}</section>}{materialHref&&<Link className="bsu-arch-material" href={materialHref} prefetch={false}>{t.ready} →</Link>}{enrichment ? <div className="space-y-7">
 <p className="bsu-arch-note">{enrichment.intro[locale]}</p>
 {enrichment.materials.length > 0 && <section><h2>{extraCopy[locale].items}</h2><div className="bsu-arch-grid">{enrichment.materials.map(m=><Link className="bsu-arch-card" key={m.href} href={m.href} prefetch={false}><strong>{m.titles[locale] || m.titles.ru}</strong><span aria-hidden="true">→</span></Link>)}</div><p className="bsu-arch-note">{extraCopy[locale].notice}</p></section>}
 {enrichment.related.length > 0 && <section><h2>{extraCopy[locale].related}</h2><div className="bsu-arch-grid">{enrichment.related.map(route=>{const target=siteRegistry.find(e=>e.route===route);return target?<Link className="bsu-arch-card" href={route} key={route} prefetch={false}><strong>{target.titles[locale]}</strong><span aria-hidden="true">→</span></Link>:null})}</div></section>}
 {!enrichment.materials.length && <p className="bsu-arch-note">{extraCopy[locale].pending}</p>}
 <Link href="/materials" className="bsu-arch-material" prefetch={false}>{extraCopy[locale].back} →</Link>
 </div> : <p className="bsu-arch-note">{t.draft}</p>}</>}</div></main>;
}
