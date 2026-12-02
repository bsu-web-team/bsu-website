import { notFound } from "next/navigation";
import { adminAccessEnabled, requireAdminRole } from "@/lib/admin-session";
import TranslationsWorkspace from "@/components/admin/TranslationsWorkspace";
export const metadata = { title: "Переводы сайта — БГУ", robots: { index: false, follow: false } };
export default async function TranslationsPage() {
  if (!adminAccessEnabled()) notFound();
  await requireAdminRole("ccr");
  return <TranslationsWorkspace />;
}
