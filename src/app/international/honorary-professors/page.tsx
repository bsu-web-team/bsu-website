// BSU real content stage 4: verified archive links
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CuratedArchiveSection from "@/components/content/CuratedArchiveSection";
export const metadata = { title: "Почётные профессора", robots: { index: false, follow: false } };
export default function Page() {
  return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CuratedArchiveSection title={"Почётные профессора"} description={"Сведения о почётных профессорах из материалов университета."} section={"international"} sources={[{"section": "international", "id": "2eeed0067ae9", "label": "Почётные профессора"}]}/><Footer/></div>;
}
