// BSU-Content-Stage2
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { sectionIndex } from "@/lib/integrated-index";
import ArchiveTopic from "@/components/education/ArchiveTopic";
export const metadata:Metadata={title:"Академическая мобильность",robots:{index:false,follow:false}};
export default function Page(){
 const entries = sectionIndex.international.filter(e => /мобильно|мобильн|обмен|mobility|exchange|алмаш/i.test(e.title));
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><ArchiveTopic topic="mobility" section="international" entries={entries}/><Footer/></div>;
}
