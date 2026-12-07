import type { Metadata } from "next";
import AdmissionsLocalized from "@/components/admissions/AdmissionsLocalized";
export const metadata: Metadata = { title: "Правила приёма" };
export default function Page() { return <AdmissionsLocalized view="rules" />; }
