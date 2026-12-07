import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicCollection from "@/components/bsu-stage3/TopicCollection";
import { sectionIndex } from "@/lib/integrated-index";
import { newsRecords } from "@/lib/news-data";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"Диссертационные советы",robots:{index:false,follow:false}};
const ids: {section:keyof typeof sectionIndex;id:string}[]=[{section:"science" as const,id:"06dc38468f64"}];
const newsSlugs:string[]=["phd-defense-economics-2026"];
export default function Page() {
 const materials=ids.flatMap(ref => {const entry=sectionIndex[ref.section].find(e=>e.id===ref.id);return entry?[{section:ref.section,entry}]:[];});
 const news=newsRecords.filter(n=>newsSlugs.includes(n.slug));
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><TopicCollection topic="dissertations" materials={materials} news={news}/><Footer/></div>;
}
