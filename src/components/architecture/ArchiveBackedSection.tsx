// BSU content migration: render actual archived source material in the target section.
// Server component. Imported archive materials require editorial verification.
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import InteriorNav from '@/components/interior/InteriorNav';
import SectionHeading from '@/components/architecture/SectionHeading';
import { getArchiveMaterial } from '@/lib/backend/content';
import type { Material } from '@/components/archive/ArchiveArticle';
import type { SiteEntry } from '@/lib/site-registry';

type Source = {section:string;id:string;href:string};
function SafeLinks({items}:{items:NonNullable<Material['blocks'][number]['links']>}) {
  return <div className="mt-3 flex flex-wrap gap-3">{items.filter(x=>x.href.startsWith('/') || /^https?:\/\//i.test(x.href)).map((a,i)=>
    a.href.startsWith('/') ? <Link key={i} href={a.href} prefetch={false} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-[#204774] hover:border-[#a7864c]">{a.label}</Link>
    : <a key={i} href={a.href} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-[#204774]">{a.label}</a>
  )}</div>;
}
function ArticleBody({data}:{data:Material}) {
  return <div className="space-y-5" lang={data.lang==='cn'?'zh-CN':data.lang}>
    {data.blocks.map((block,i)=>{
      if(block.kind==='heading') return <div key={i}><h3 className="mt-8 text-xl font-bold text-[#204774]">{block.text}</h3>{block.links&&<SafeLinks items={block.links}/>}</div>;
      if(block.kind==='image' && block.href) return <figure key={i} className="rounded-xl bg-white p-3"><Image src={block.href} alt={block.text??''} width={1100} height={720} unoptimized className="mx-auto h-auto max-h-[550px] max-w-full object-contain"/>{block.text&&<figcaption className="mt-2 text-sm text-slate-600">{block.text}</figcaption>}</figure>;
      if(block.kind==='table') return <div key={i} className="overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full border-collapse text-sm"><tbody>{block.rows?.map((row,j)=><tr key={j}>{row.map((cell,k)=><td key={k} className="border border-slate-200 p-3 align-top">{cell}</td>)}</tr>)}</tbody></table>{block.links&&<SafeLinks items={block.links}/>}</div>;
      return <div key={i} className="rounded-xl border border-slate-200 bg-white p-5"><p className="whitespace-pre-line leading-8 text-slate-800">{block.kind==='bullet'?'• ':''}{block.text??''}</p>{block.links&&<SafeLinks items={block.links}/>}</div>;
    })}
  </div>;
}
export default async function ArchiveBackedSection({entry,sources}:{entry:SiteEntry;sources:Source[]}) {
  const archive = await Promise.all(sources.map(async s=>({source:s, data:await getArchiveMaterial(s.id)})));
  return <div className="min-h-screen bg-[#f5f7fa] text-slate-900"><Header/><InteriorNav route={entry.route}/>
    <main>
      <section className="bg-[#204774] px-5 py-14 text-white sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold tracking-widest text-[#dfbd7e]">Университет</p><SectionHeading entry={entry}/></div></section>
      <div className="mx-auto max-w-5xl space-y-8 px-5 py-12 sm:px-8">
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">Архивные материалы БГУ. Актуальные сведения уточняйте в соответствующем подразделении.</p>
        {archive.map(({source,data},i)=>data ? <article key={source.id} className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4"><h2 className="max-w-3xl text-2xl font-bold text-[#204774]">{data.title}</h2><Link href={source.href} prefetch={false} className="text-sm font-semibold text-[#204774] underline">Исходная запись</Link></div>
          {data.variants.length>1&&<nav aria-label="Языковые версии архивного материала" className="flex flex-wrap gap-2">{data.variants.map(v=><Link key={v.id} href={`/${source.section}/content/${v.id}`} prefetch={false} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-[#204774]">{v.lang==='cn'?'中文':v.lang.toUpperCase()}</Link>)}</nav>}
          <ArticleBody data={data}/>
        </article> : <div key={i} className="rounded-xl border border-slate-200 bg-white p-5"><p>Архивная запись временно недоступна.</p><Link className="text-[#204774] underline" href={source.href}>Открыть архивный материал</Link></div>)}
      </div>
    </main><Footer/></div>;
}
