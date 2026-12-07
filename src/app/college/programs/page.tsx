// BSU-Content-Stage2
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import CollegePrograms from "@/components/education/CollegePrograms";
export const metadata:Metadata={title:"Специальности колледжа",robots:{index:false,follow:false}};
export default function Page(){

 return <div className="min-h-screen bg-[#f5f7fb]"><Header/><CollegePrograms/><Footer/></div>;
}
