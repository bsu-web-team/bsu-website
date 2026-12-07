// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/science/journals/izvestia")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "science", "id": "485245b27ae2", "href": "/science/content/485245b27ae2"}, {"section": "science", "id": "1c7c4b1a8776", "href": "/science/content/1c7c4b1a8776"}]}/>;
}
