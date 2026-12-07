// BSU real content stage 4
import Link from "next/link";
import { getArchiveMaterial } from "@/lib/backend/content";

type Source = { section: string; id: string; label: string };
type Props = { title: string; description: string; sources: Source[]; section: string };

function readableBlocks(blocks: {kind: string; text?: string}[]) {
  // Preserve actual source text and headings; never invent article prose.
  return blocks.filter(b => b.text?.trim() && ["heading", "paragraph", "bullet", "text"].includes(b.kind)).slice(0, 9);
}
export default async function CuratedArchiveSection({title, description, sources, section}: Props) {
  const results = await Promise.all(sources.map(async source => ({ source, data: await getArchiveMaterial(source.id) })));
  return <main className="min-h-[65vh] bg-[#f5f7fb] text-slate-900">
    <section className="bg-[#204774] px-5 py-14 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href={`/${section}`} className="text-sm text-blue-100 hover:underline">← Раздел {section === "science" ? "«Наука»" : "«Международное сотрудничество»"}</Link>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl leading-7 text-blue-100">{description}</p>
      </div>
    </section>
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <p className="mb-6 text-sm text-slate-500">Архивные материалы университета. Актуальные сведения уточняйте в соответствующем подразделении.</p>
      <div className="space-y-7">
      {results.map(({source,data}) => <article key={source.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#906f3b]">Архив БГУ · {data?.lang?.toUpperCase() ?? "источник"}</p>
        <h2 className="mt-3 text-2xl font-bold text-[#204774]">{data?.title || source.label}</h2>
        {data ? <div className="mt-5 space-y-4">
          {readableBlocks(data.blocks).map((b,i) => b.kind === "heading"
            ? <h3 key={i} className="text-lg font-semibold text-[#204774]">{b.text}</h3>
            : <p key={i} className="whitespace-pre-line break-words leading-7 text-slate-700">{b.kind === "bullet" ? "• " : ""}{b.text}</p>)}
        </div> : <p className="mt-4 text-slate-600">Архивный материал не удалось загрузить. Проверьте источник.</p>}
        <Link href={`/${source.section}/content/${source.id}`} prefetch={false} className="mt-6 inline-flex rounded-lg bg-[#204774] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143454]">Открыть полный материал →</Link>
        {data?.variants?.length ? <div className="mt-5 flex flex-wrap gap-2">{data.variants.filter(v=>v.id!==source.id).map(v=><Link key={v.id} href={`/${source.section}/content/${v.id}`} prefetch={false} className="rounded-full border border-slate-200 px-3 py-1 text-xs text-[#204774]">{v.lang.toUpperCase()}</Link>)}</div> : null}
      </article>)}
      </div>
    </div>
  </main>;
}
