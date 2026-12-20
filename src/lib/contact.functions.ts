import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './portfolio';
export const submitContact=createServerFn({method:'POST'}).inputValidator((input:unknown)=>contactSchema.parse(input)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const id=crypto.randomUUID(); const {trap,...fields}=data;
 const {error}=await supabaseAdmin.from('contact_submissions').insert({id,...fields});
 if(error)return {ok:false};
 if(!trap){const {notifyOwner}=await import('@lovable.dev/email-js');const result=await notifyOwner({subject:'New NEXORA portfolio message',text:`Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`contact-${id}`});console.log('owner notification',JSON.stringify(result));}
 return {ok:true};
});
