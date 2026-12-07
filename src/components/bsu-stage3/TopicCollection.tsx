"use client";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Entry, SectionName } from "@/lib/integrated-index";
import type { NewsRecord } from "@/lib/news-data";

type Language = "ru" | "ky" | "en" | "zh-CN";
type Topic = "conferences" | "publications" | "dissertations" | "journals" | "scienceOffice" | "grants" | "internationalOffice" | "college" | "clubs" | "careers";
type LinkedMaterial = {section:SectionName;entry:Entry};
type TopicProps = {topic:Topic; materials:LinkedMaterial[]; news:NewsRecord[]};
const titles:Record<Topic,Record<Language,string>>={
 conferences:{ru:"Научные конференции",ky:"Илимий конференциялар",en:"Research conferences","zh-CN":"学术会议"},
 publications:{ru:"Научные публикации",ky:"Илимий жарыялар",en:"Research publications","zh-CN":"科研出版物"},
 dissertations:{ru:"Диссертационные советы",ky:"Диссертациялык кеңештер",en:"Dissertation councils","zh-CN":"学位论文委员会"},
 journals:{ru:"Научные журналы",ky:"Илимий журналдар",en:"Academic journals","zh-CN":"学术期刊"},
 scienceOffice:{ru:"Управление научной деятельности",ky:"Илимий ишмердүүлүк башкармалыгы",en:"Research administration","zh-CN":"科研管理部门"},
 grants:{ru:"Международные гранты и программы",ky:"Эл аралык гранттар жана программалар",en:"International grants and programs","zh-CN":"国际资助与项目"},
 internationalOffice:{ru:"Отдел международных связей",ky:"Эл аралык байланыштар бөлүмү",en:"International relations office","zh-CN":"国际关系办公室"},
 college:{ru:"Колледж БГУ",ky:"БМУ колледжи",en:"BSU College","zh-CN":"大学学院"},
 clubs:{ru:"Студенческие объединения и мероприятия",ky:"Студенттик бирикмелер жана иш-чаралар",en:"Student activities","zh-CN":"学生活动"},
 careers:{ru:"Практика и развитие карьеры",ky:"Практика жана карьера",en:"Internships and careers","zh-CN":"实习与就业"}
};
const lex={
 ru:{arch:"Материалы архива",updates:"Связанные публикации",read:"Открыть материал",source:"Источник",unverified:"Сведения перенесены из архива БГУ. Актуальность и точность необходимо проверить до публикации.",missing:"Для полноценного раздела нужны утверждённые сведения университета. Найденные материалы представлены ниже только как связанные источники.",noContent:"Подтверждённых материалов в импортированном каталоге пока нет.",back:"Вернуться в раздел",collegeNotice:"Не публикуем неподтверждённые специальности, условия приёма и сотрудников колледжа. Требуются официальные данные колледжа.",grantsNotice:"Эти архивные проекты и образовательные программы не подтверждены как действующие грантовые конкурсы. Сроки и условия участия необходимо уточнить.",councilNotice:"У нас нет проверенного действующего списка диссертационных советов и их состава. Ниже — только связанные материалы о научной деятельности.",clubsNotice:"Эти публикации не являются утверждённым реестром действующих студенческих клубов.",more:"Перейти"},
 ky:{arch:"Архив материалдары",updates:"Тиешелүү жаңылыктар",read:"Материалды ачуу",source:"Булак",unverified:"Архивден алынган маалыматтар жарыялоого чейин такталышы керек.",missing:"Бул бөлүм үчүн университеттин расмий маалыматы талап кылынат.",noContent:"Такталган материалдар азырынча табылган жок.",back:"Бөлүмгө кайтуу",collegeNotice:"Колледждин тастыкталбаган адистиктери жана кабыл алуу шарттары жарыяланбайт.",grantsNotice:"Бул долбоорлор учурдагы гранттык сынактар деп ырасталган эмес.",councilNotice:"Диссертациялык кеңештердин актуалдуу тизмеси тактала элек.",clubsNotice:"Бул архив материалдары учурда иштеген клубдардын расмий тизмеси эмес.",more:"Өтүү"},
 en:{arch:"Archive resources",updates:"Related news",read:"Open resource",source:"Source",unverified:"These archived BSU resources require editorial verification before publication.",missing:"Approved university information is required to complete this section.",noContent:"No verified records were found in the imported index.",back:"Return to section",collegeNotice:"Unverified college courses, admissions conditions and staff are not published.",grantsNotice:"These archived programs are not verified as active grant competitions.",councilNotice:"An approved current list of dissertation councils and members is not available.",clubsNotice:"These archive records are not a verified list of currently active student clubs.",more:"View"},
 "zh-CN":{arch:"档案资料",updates:"相关新闻",read:"查看资料",source:"来源",unverified:"大学档案资料在发布前需要核实。",missing:"本栏目需要经大学确认的正式资料。",noContent:"导入目录尚无核实资料。",back:"返回栏目",collegeNotice:"不发布未经证实的学院专业、招生规定或人员信息。",grantsNotice:"这些历史项目未经确认属于当前开放的资助申请。",councilNotice:"目前没有经过核实的学位论文委员会成员名单。",clubsNotice:"历史资料并非现有学生社团的正式名单。",more:"查看"}
} as const;
const roots:Record<Topic,string>={conferences:"/science",publications:"/science",dissertations:"/science",journals:"/science",scienceOffice:"/science",grants:"/international",internationalOffice:"/international",college:"/college",clubs:"/student-life",careers:"/student-life"};
const special:Partial<Record<Topic,"collegeNotice"|"grantsNotice"|"councilNotice"|"clubsNotice">>={college:"collegeNotice",grants:"grantsNotice",dissertations:"councilNotice",clubs:"clubsNotice"};
const extras:Partial<Record<Topic,{href:string;ru:string;ky:string;en:string;cn:string}[]>>={
 college:[{href:"/college/programs",ru:"Специальности",ky:"Адистиктер",en:"Programs",cn:"专业"},{href:"/college/admissions",ru:"Поступление",ky:"Кабыл алуу",en:"Admissions",cn:"招生"},{href:"/college/administration",ru:"Администрация",ky:"Администрация",en:"Administration",cn:"管理"}],
 journals:[{href:"/science/journals/vestnik",ru:"Журнал «Вестник БГУ»",ky:"БМУ Вестниги",en:"BSU Vestnik",cn:"大学学报"},{href:"/science/journals/izvestia",ru:"Журнал «Известия БГУ»",ky:"БМУ Известиясы",en:"BSU Izvestia",cn:"大学学术期刊"},{href:"/science/journals/problems",ru:"«Проблемы»",ky:"«Проблемы»",en:"Problems",cn:"问题"}],
 careers:[{href:"/about/administration/quality-careers",ru:"Отдел качества, практики и карьеры",ky:"Сапат, практика жана карьера",en:"Quality and careers office",cn:"质量与就业部门"}]
};
export default function TopicCollection({topic,materials,news}:TopicProps){
 const {locale}=useLocale();const t=lex[locale];const heading=titles[topic][locale];const sp=special[topic];
 const materialLink=(item:LinkedMaterial)=>`/${item.section}/content/${item.entry.variants[locale]||item.entry.id}`;
 const isJournals=topic==="journals";
 return <main className="min-h-[65vh] bg-[#f5f7fb] text-slate-900">
  <header className="bg-[#204774] px-5 py-16 text-white"><div className="mx-auto max-w-7xl"><Link className="text-blue-100 underline" href={roots[topic]}>{t.back}</Link><p className="mt-8 text-xs font-bold tracking-widest text-[#dec18e]">BSU / {topic==="college"?"COLLEGE":topic==="grants"||topic==="internationalOffice"?"INTERNATIONAL":topic==="clubs"||topic==="careers"?"STUDENTS":"RESEARCH"}</p><h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{heading}</h1></div></header>
  <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
   {sp&&<div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-5 text-sm leading-6 text-slate-700">{t[sp]}</div>}
   {extras[topic]&&<nav aria-label={heading} className="mb-9 grid gap-3 sm:grid-cols-3">{extras[topic]!.map(l=><Link className="rounded-xl border border-slate-200 bg-white p-5 font-semibold text-[#204774] hover:border-[#d3aa69]" href={l.href} key={l.href}>{locale==="ru"?l.ru:locale==="ky"?l.ky:locale==="en"?l.en:l.cn} ↗</Link>)}</nav>}
   {materials.length>0&&<section><h2 className="mb-5 text-2xl font-bold text-[#204774]">{t.arch}</h2><div className={isJournals?"grid gap-5 md:grid-cols-2":"grid gap-4 md:grid-cols-2 xl:grid-cols-3"}>{materials.map(({entry,section})=><article key={section+entry.id} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-4 h-1 w-16 rounded-full bg-[#a7864c]"/><h3 className="break-words text-lg font-bold leading-snug text-[#204774]">{entry.titles[locale]||entry.titles.ru||entry.title}</h3><span className="mt-3 text-xs text-slate-500">{t.source}: {section}</span><Link className="mt-auto pt-6 font-semibold text-[#204774] underline" href={`/${section}/content/${entry.variants[locale]||entry.id}`} prefetch={false}>{t.read} ↗</Link></article>)}</div></section>}
   {news.length>0&&<section className="mt-12"><h2 className="mb-5 text-2xl font-bold text-[#204774]">{t.updates}</h2><div className="space-y-3">{news.map(n=><Link key={n.slug} href={`/news/${n.slug}`} className="block rounded-xl border border-slate-200 bg-white p-5 hover:border-[#a7864c]"><p className="text-xs text-slate-500">{n.date} · {n.category}</p><h3 className="mt-2 text-lg font-bold text-[#204774]">{n.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{n.excerpt}</p></Link>)}</div></section>}
   {!materials.length&&!news.length&&topic!=="college"&&<p className="rounded-xl border bg-white p-6">{t.noContent}</p>}
   <footer className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">{t.unverified}</footer>
  </div>
 </main>;
}
