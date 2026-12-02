import type {Metadata} from 'next'
import {SiteShell,SectionLabel} from '@/components/site/site-shell'
import {QuoteForm} from '@/components/site/quote-form'
export const metadata:Metadata={title:'Get a Free Website Quote',description:'Tell Sharpsites about your website project. Request a free, no-obligation quote for web design, development, e-commerce or SEO in Auckland and New Zealand.',alternates:{canonical:'/get-a-quote'}}
export default function QuotePage(){return <SiteShell><main className="page-container"><section className="inner-hero"><SectionLabel>YOUR NEXT STEP · NO OBLIGATION</SectionLabel><h1>Let’s make it<br/><em>a little clearer.</em></h1><p>Tell us a little about your business and what you have in mind. We’ll take a look and get back to you with a useful next step.</p><div className="inner-hero-meta"><span>PROJECT ENQUIRY / 5 STEPS</span><span>AUCKLAND · NEW ZEALAND</span></div></section><QuoteForm/></main></SiteShell>}
