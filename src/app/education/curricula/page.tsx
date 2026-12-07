// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/education/curricula")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "programs", "id": "eb07d398bba2", "href": "/programs/content/eb07d398bba2"}]}/>;
}
