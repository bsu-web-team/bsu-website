// BSU real content stage 4: verified archive links
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CuratedArchiveSection from "@/components/content/CuratedArchiveSection";
export const metadata = { title: "Научные публикации: «Проблемы»", robots: { index: false, follow: false } };
export default function Page() {
  return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CuratedArchiveSection title={"Научные публикации: «Проблемы»"} description={"Материалы из научного архива БГУ с названием «Проблемы»."} section={"science"} sources={[{"section": "science", "id": "c69d15d08c1b", "label": "Проблемы"}]}/><Footer/></div>;
}
