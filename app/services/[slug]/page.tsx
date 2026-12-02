import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {services} from '@/components/site/content'
import {SiteShell,SectionLabel,ActionLink} from '@/components/site/site-shell'
import {ServicePageBody,CTASection} from '@/components/site/sections'
export function generateStaticParams(){return services.map(({slug})=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)return {};return {title:`${service.title} Auckland & New Zealand`,description:`${service.short} Sharpsites helps Auckland, North Shore and New Zealand businesses create a stronger online presence.`,alternates:{canonical:`/services/${slug}`}}}
export default async function ServiceDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)notFound();return <SiteShell><main className="page-container"><section className="inner-hero"><SectionLabel>{service.eyebrow} · AUCKLAND & NEW ZEALAND</SectionLabel><h1>{service.title}<br/><em>for your next step.</em></h1><p>{service.intro}</p><div className="inner-hero-meta"><span>SHARP SITES / SERVICE {services.indexOf(service)+1}</span><ActionLink>Get a free quote</ActionLink></div></section><ServicePageBody service={service}/></main><CTASection title={`Let’s talk about ${service.title.toLowerCase()}.`} copy="Share what you have in mind. We’ll help you work out a practical next step."/></SiteShell>}
