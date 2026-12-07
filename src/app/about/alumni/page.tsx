// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/about/alumni")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "student-life", "id": "ed850bacbcb0", "href": "/student-life/content/ed850bacbcb0"}]}/>;
}
