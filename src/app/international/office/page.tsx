import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicCollection from "@/components/bsu-stage3/TopicCollection";
import { sectionIndex } from "@/lib/integrated-index";
import { newsRecords } from "@/lib/news-data";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"Отдел международных связей",robots:{index:false,follow:false}};
const ids: {section:keyof typeof sectionIndex;id:string}[]=[{section:"international" as const,id:"85e9aa3b646c"},{section:"international" as const,id:"d0f8fdb3ebde"}];
const newsSlugs:string[]=["szeged-internship-2026"];
export default function Page() {
 const materials=ids.flatMap(ref => {const entry=sectionIndex[ref.section].find(e=>e.id===ref.id);return entry?[{section:ref.section,entry}]:[];});
 const news=newsRecords.filter(n=>newsSlugs.includes(n.slug));
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><TopicCollection topic="internationalOffice" materials={materials} news={news}/><Footer/></div>;
}
