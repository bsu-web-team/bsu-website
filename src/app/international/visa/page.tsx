// BSU real content stage 4: verified archive links
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CuratedArchiveSection from "@/components/content/CuratedArchiveSection";
export const metadata = { title: "Визовая поддержка", robots: { index: false, follow: false } };
export default function Page() {
  return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CuratedArchiveSection title={"Визовая поддержка"} description={"Архивные материалы для иностранных студентов и гостей БГУ. Актуальные условия необходимо сверять с ответственным отделом."} section={"international"} sources={[{"section": "international", "id": "68e64e6ebe8a", "label": "Визовая поддержка"}, {"section": "international", "id": "083ab9293aa5", "label": "Визовая поддержка — дополнительный материал"}, {"section": "international", "id": "1ff00064daf4", "label": "Информация для иностранных студентов"}]}/><Footer/></div>;
}
