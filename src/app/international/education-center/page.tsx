// BSU: real archive content for this section (editorial review pending).
import ArchiveBackedSection from '@/components/architecture/ArchiveBackedSection';
import {siteRegistry} from '@/lib/site-registry';
export const metadata={robots:{index:false,follow:false}};
export default function Page(){
 const entry=siteRegistry.find(e=>e.route==="/international/education-center")!;
 return <ArchiveBackedSection entry={entry} sources={[{"section": "continuing-education", "id": "c5959c2c688c", "href": "/continuing-education/content/c5959c2c688c"}]}/>;
}
