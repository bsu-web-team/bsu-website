'use client';
import {useSearchParams} from 'next/navigation';
import {Suspense} from 'react';
import {useLocale} from '@/components/i18n/LocaleProvider';
import SearchExperience from './SearchExperience';
function SearchResults(){const params=useSearchParams();const query=params.get('q')??'';return <SearchExperience key={query} initialQuery={query}/>;}
export default function SearchPageClient(){const {locale}=useLocale();return <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8"><p className="text-xs font-bold tracking-widest text-[#88672f]">{ {ru:'ПОИСК БГУ',ky:'БМУ ИЗДӨӨ',en:'BSU SEARCH','zh-CN':'大学搜索'}[locale] }</p><h1 className="mb-8 mt-3 text-3xl font-extrabold text-[#204774] sm:text-5xl">{{ru:'Поиск по университету',ky:'Университет боюнча издөө',en:'Search the university','zh-CN':'搜索大学网站'}[locale]}</h1><Suspense fallback={<div className="min-h-80"/>}><SearchResults/></Suspense></section>}
