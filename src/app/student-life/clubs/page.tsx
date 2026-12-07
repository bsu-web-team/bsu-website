import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicCollection from "@/components/bsu-stage3/TopicCollection";
import { sectionIndex } from "@/lib/integrated-index";
import { newsRecords } from "@/lib/news-data";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"Студенческие объединения",robots:{index:false,follow:false}};
const ids: {section:keyof typeof sectionIndex;id:string}[]=[{section:"student-life" as const,id:"f9952ddc3044"},{section:"student-life" as const,id:"0ecc8a1416c3"}];
const newsSlugs:string[]=[];
export default function Page() {
 const materials=ids.flatMap(ref => {const entry=sectionIndex[ref.section].find(e=>e.id===ref.id);return entry?[{section:ref.section,entry}]:[];});
 const news=newsRecords.filter(n=>newsSlugs.includes(n.slug));
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><TopicCollection topic="clubs" materials={materials} news={news}/><Footer/></div>;
}
