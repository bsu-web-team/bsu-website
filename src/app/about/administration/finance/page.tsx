// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/about/administration/finance")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "about", "id": "7c455a6bc360", "href": "/about/content/7c455a6bc360"}]}/>;
}
