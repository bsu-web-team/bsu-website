// BSU real content stage 4: verified archive links
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CuratedArchiveSection from "@/components/content/CuratedArchiveSection";
export const metadata = { title: "Студенческая научная работа", robots: { index: false, follow: false } };
export default function Page() {
  return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CuratedArchiveSection title={"Студенческая научная работа"} description={"Архивные сведения о научно-исследовательской деятельности студентов."} section={"science"} sources={[{"section": "science", "id": "1fe7e42ec3db", "label": "Научно-исследовательские работы студентов"}]}/><Footer/></div>;
}
