// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/about/administration/quality-careers")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "about", "id": "ad69111c8d38", "href": "/about/content/ad69111c8d38"}]}/>;
}
