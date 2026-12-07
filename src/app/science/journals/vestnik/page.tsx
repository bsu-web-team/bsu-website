// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/science/journals/vestnik")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "science", "id": "35fbb7b1a4d8", "href": "/science/content/35fbb7b1a4d8"}]}/>;
}
