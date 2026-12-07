import type { Metadata } from "next";
import AboutLocalized from "@/components/about/AboutLocalized";
export const metadata: Metadata = { title: "История университета" };
export default function Page() { return <AboutLocalized view="history" />; }
