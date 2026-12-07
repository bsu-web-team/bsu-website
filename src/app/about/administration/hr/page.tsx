// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/about/administration/hr")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "about", "id": "cedab2bb4acb", "href": "/about/content/cedab2bb4acb"}]}/>;
}
