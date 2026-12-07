import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
    <Header />
    <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-sm font-bold tracking-[0.2em] text-[#a7864c]">БГУ · 404</p>
      <h1 className="mt-4 text-4xl font-bold text-[#102b4e] sm:text-5xl">Страница не найдена</h1>
      <p className="mt-5 max-w-xl text-base text-slate-600">Возможно, адрес изменился или страница больше не доступна.</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="rounded-xl bg-[#204774] px-6 py-3 font-semibold text-white hover:bg-[#102b4e]">На главную</Link>
        <Link href="/site-map" className="rounded-xl border border-[#204774] px-6 py-3 font-semibold text-[#204774] hover:bg-blue-50">Карта сайта</Link>
      </div>
    </main>
    <Footer />
  </div>;
}
