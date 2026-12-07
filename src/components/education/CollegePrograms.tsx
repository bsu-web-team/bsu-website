// BSU-Content-Stage2
"use client";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
const content = {
 ru:{title:"Специальности колледжа",note:"Подтверждённый перечень специальностей колледжа в текущем каталоге отсутствует. Программы университета не являются автоматически программами колледжа.",desc:"Ниже — разделы, где можно узнать о колледже и поступлении. Перечень специальностей необходимо получить у администрации колледжа.",college:"О колледже",admissions:"Поступление в колледж",contacts:"Контакты БГУ"},
 ky:{title:"Колледждин адистиктери",note:"Учурда колледждин тастыкталган адистиктер тизмеси каталогдо жок.",desc:"Колледж жана кабыл алуу жөнүндө байланышкан бөлүмдөр.",college:"Колледж тууралуу",admissions:"Колледжге кабыл алуу",contacts:"БМУ байланыштары"},
 en:{title:"College programs",note:"An approved college-program list is not available in the current data. University degree programs must not be presented as college programs.",desc:"Use these related pages for information until the college provides an approved list.",college:"About the college",admissions:"College admissions",contacts:"University contacts"},
 "zh-CN":{title:"学院专业",note:"目前没有经过核实的学院专业名单，不能将大学本科专业误作为学院专业。",desc:"以下为相关栏目，正式名单有待学院确认。",college:"学院介绍",admissions:"学院招生",contacts:"大学联系方式"}
} as const;
export default function CollegePrograms(){const {locale}=useLocale();const t=content[locale];return <main className="min-h-[65vh] bg-[#f5f7fb]"><section className="bg-[#204774] px-5 py-16 text-white"><div className="mx-auto max-w-7xl"><h1 className="text-4xl font-extrabold">{t.title}</h1><p className="mt-5 max-w-3xl text-blue-100">{t.desc}</p></div></section><section className="mx-auto max-w-7xl px-5 py-12"><p className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-slate-700">{t.note}</p><div className="mt-7 grid gap-4 sm:grid-cols-3">{[["/college",t.college],["/college/admissions",t.admissions],["/contacts",t.contacts]].map(([url,label])=><Link className="rounded-2xl border bg-white p-6 font-semibold text-[#204774] shadow-sm" key={url} href={url}>{label}</Link>)}</div></section></main>}
