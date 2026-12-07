"use client";
import {useLocale} from '@/components/i18n/LocaleProvider';
import type {SiteEntry} from '@/lib/site-registry';
export default function SectionHeading({entry}:{entry:SiteEntry}) {
  const {locale}=useLocale();
  return <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{entry.titles[locale]??entry.titles.ru}</h1>;
}
