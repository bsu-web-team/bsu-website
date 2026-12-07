// BSU real content stage 4: verified archive links
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CuratedArchiveSection from "@/components/content/CuratedArchiveSection";
export const metadata = { title: "Молодые учёные", robots: { index: false, follow: false } };
export default function Page() {
  return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CuratedArchiveSection title={"Молодые учёные"} description={"Материалы о Совете молодых учёных БГУ."} section={"science"} sources={[{"section": "science", "id": "01dc72d3f641", "label": "Совет молодых учёных"}]}/><Footer/></div>;
}
