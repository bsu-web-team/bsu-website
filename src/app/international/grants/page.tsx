import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicCollection from "@/components/bsu-stage3/TopicCollection";
import { sectionIndex } from "@/lib/integrated-index";
import { newsRecords } from "@/lib/news-data";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"Международные программы и гранты",robots:{index:false,follow:false}};
const ids: {section:keyof typeof sectionIndex;id:string}[]=[{section:"international" as const,id:"95c7400c0ab2"},{section:"international" as const,id:"e2cf89528911"},{section:"international" as const,id:"7b57a39a9f93"}];
const newsSlugs:string[]=[];
export default function Page() {
 const materials=ids.flatMap(ref => {const entry=sectionIndex[ref.section].find(e=>e.id===ref.id);return entry?[{section:ref.section,entry}]:[];});
 const news=newsRecords.filter(n=>newsSlugs.includes(n.slug));
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><TopicCollection topic="grants" materials={materials} news={news}/><Footer/></div>;
}
