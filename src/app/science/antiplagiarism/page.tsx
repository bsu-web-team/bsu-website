// BSU real content stage 4: verified archive links
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CuratedArchiveSection from "@/components/content/CuratedArchiveSection";
export const metadata = { title: "Антиплагиат", robots: { index: false, follow: false } };
export default function Page() {
  return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CuratedArchiveSection title={"Антиплагиат"} description={"Материалы БГУ о проверке академических работ."} section={"science"} sources={[{"section": "science", "id": "afc75c7bc091", "label": "Памятка для студентов БГУ по системе «Антиплагиат»"}]}/><Footer/></div>;
}
