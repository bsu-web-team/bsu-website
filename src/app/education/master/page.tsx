// BSU-Content-Stage2
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { getPrograms } from "@/lib/backend/data";
import LevelCatalog from "@/components/education/LevelCatalog";
export const metadata:Metadata={title:"Магистратура",robots:{index:false,follow:false}};
export default async function Page(){
 const programs = await getPrograms();
 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><LevelCatalog level="Магистратура" programs={programs}/><Footer/></div>;
}
