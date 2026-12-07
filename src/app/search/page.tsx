import InteriorNav from "@/components/interior/InteriorNav";
import type {Metadata} from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SearchPageClient from '@/components/search/SearchPageClient';
export const metadata:Metadata={title:'Поиск',robots:{index:false,follow:true}};
export default function SearchPage(){return <div className="min-h-screen bg-white text-slate-900"><Header/><main>
<InteriorNav route="/search"/>
<SearchPageClient/></main><Footer/></div>}
