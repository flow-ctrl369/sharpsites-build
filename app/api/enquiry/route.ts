import {NextResponse} from 'next/server'
import {Resend} from 'resend'

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
const allowedServices=new Set(['New website','Website redesign','E-commerce','Landing page','SEO','Maintenance','Other'])
function safeText(value:unknown,max=3000){return typeof value==='string'?value.trim().slice(0,max):''}
export async function POST(request:Request){
 try{
  const contentLength=Number(request.headers.get('content-length')||0)
  if(contentLength>20000)return NextResponse.json({error:'Your enquiry is too large. Please shorten it and try again.'},{status:413})
  const data=await request.json() as Record<string,unknown>
  if(safeText(data.websiteField,200))return NextResponse.json({ok:true})
  const business=safeText(data.business,160),contact=safeText(data.contact,160),industry=safeText(data.industry,120),email=safeText(data.email,254),description=safeText(data.description,3000),timeframe=safeText(data.timeframe,120),phone=safeText(data.phone,60),website=safeText(data.website,300),budget=safeText(data.budget,100),type=safeText(data.type,50)||'Quote request'
  const services=Array.isArray(data.services)?data.services.filter((item):item is string=>typeof item==='string'&&allowedServices.has(item)).slice(0,7):[]
  if(!business||!contact||!industry||description.length<8||!timeframe||!emailPattern.test(email)||!services.length)return NextResponse.json({error:'Please check the required details and try again.'},{status:400})
  if(website&&!/^https?:\/\//i.test(website))return NextResponse.json({error:'Please enter a valid website URL beginning with https:// or http://.'},{status:400})
  const apiKey=process.env.RESEND_API_KEY,recipient=process.env.CONTACT_EMAIL,domain=process.env.RESEND_EMAIL_DOMAIN
  if(!apiKey||!recipient||!domain)return NextResponse.json({error:'Enquiry email is not configured yet. Please email the business directly or try again later.'},{status:503})
  const fromDomain=domain.replace(/^https?:\/\//,'').replace(/\/$/,'')
  const resend=new Resend(apiKey)
  const {error}=await resend.emails.send({from:`Sharpsites Enquiries <enquiries@${fromDomain}>`,to:[recipient],replyTo:email,subject:`${type}: ${business}`,text:[`${type} — Sharpsites`,'',`Business: ${business}`,`Contact: ${contact}`,`Industry: ${industry}`,`Website: ${website||'Not provided'}`,`Services: ${services.join(', ')}`,'',`Project details: ${description}`,`Budget: ${budget||'Not provided'}`,`Timeframe: ${timeframe}`,`Email: ${email}`,`Phone: ${phone||'Not provided'}`].join('\n'),html:`<main style="font-family:Arial,sans-serif;color:#292d32;max-width:640px;margin:auto"><p style="font-size:11px;letter-spacing:2px;color:#1877f2">SHARP SITES · ${type.toUpperCase()}</p><h1 style="font-size:25px">New enquiry from ${escapeHtml(business)}</h1><table style="border-collapse:collapse;width:100%;font-size:14px">${[['Contact',contact],['Business',business],['Industry',industry],['Website',website||'Not provided'],['Services',services.join(', ')],['Project details',description],['Budget',budget||'Not provided'],['Timeframe',timeframe],['Email',email],['Phone',phone||'Not provided']].map(([k,v])=>`<tr><th style="text-align:left;padding:10px;border-bottom:1px solid #ddd;color:#697177;width:150px">${escapeHtml(k)}</th><td style="padding:10px;border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}</table><p style="font-size:11px;color:#697177;margin-top:24px">Reply to this email to respond directly to the enquirer.</p></main>`})
  if(error){console.error('Resend enquiry delivery failed',error);return NextResponse.json({error:'We could not deliver your enquiry right now. Please try again later.'},{status:502})}
  return NextResponse.json({ok:true})
 }catch(error){console.error('Enquiry endpoint failed',error);return NextResponse.json({error:'We could not process your enquiry. Please try again.'},{status:400})}
}
function escapeHtml(value:string){return value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]||char))}
