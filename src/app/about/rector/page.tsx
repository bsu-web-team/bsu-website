// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/about/rector")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "about", "id": "eee39d1850b6", "href": "/about/content/eee39d1850b6"}]}/>;
}
