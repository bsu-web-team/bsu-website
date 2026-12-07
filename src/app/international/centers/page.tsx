// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/international/centers")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "international", "id": "dc1fd727f191", "href": "/international/content/dc1fd727f191"}]}/>;
}
