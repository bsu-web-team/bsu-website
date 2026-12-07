// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/education/methodical-council")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "about", "id": "1b3882f148be", "href": "/about/content/1b3882f148be"}]}/>;
}
