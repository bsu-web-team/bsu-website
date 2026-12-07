// BSU-Content-Stage2
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { sectionIndex } from "@/lib/integrated-index";
import ArchiveTopic from "@/components/education/ArchiveTopic";
export const metadata:Metadata={title:"Научные исследования",robots:{index:false,follow:false}};
export default function Page(){
 const entries = sectionIndex.science.filter(e => /исследован|изилд|research|научн/i.test(e.title));
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><ArchiveTopic topic="research" section="science" entries={entries}/><Footer/></div>;
}
