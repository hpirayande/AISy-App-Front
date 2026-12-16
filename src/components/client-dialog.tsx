"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { Plus, X } from "lucide-react";
import { useState } from "react";
export type Client = { name:string; age:string; gender:string; status:string; job:string; phone:string };
export function ClientDialog({ onAdd }: { onAdd:(client:Client)=>void }) {
 const [form,setForm]=useState<Client>({name:"",age:"",gender:"",status:"",job:"",phone:""});
 const update=(key:keyof Client,value:string)=>setForm(p=>({...p,[key]:value}));
 return <Dialog.Root><Dialog.Trigger asChild><button className="primary-btn" style={{display:"flex",alignItems:"center",gap:8}}><Plus size={17}/> مراجعه‌کننده جدید</button></Dialog.Trigger>
 <Dialog.Portal><Dialog.Overlay style={{position:"fixed",inset:0,background:"#102b3b80",zIndex:20}}/><Dialog.Content dir="rtl" className="panel" style={{position:"fixed",zIndex:21,top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"min(92vw,540px)",padding:28,outline:"none"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}><div><Dialog.Title style={{fontWeight:800,fontSize:19}}>افزودن مراجعه‌کننده</Dialog.Title><Dialog.Description style={{color:"#6B7C90",fontSize:13,marginTop:6}}>اطلاعات اولیه را وارد کنید.</Dialog.Description></div><Dialog.Close asChild><button className="soft-btn" aria-label="بستن"><X size={17}/></button></Dialog.Close></div>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
 {([{k:"name",l:"نام و نام خانوادگی",p:"نام مراجعه‌کننده"},{k:"age",l:"سن",p:"مثلاً ۳۰"},{k:"gender",l:"جنسیت",p:"زن / مرد"},{k:"status",l:"وضعیت تأهل",p:"مجرد / متأهل"},{k:"job",l:"شغل",p:"عنوان شغلی"},{k:"phone",l:"شماره تماس",p:"09xxxxxxxxx"}] as const).map(f=><label key={f.k} style={{fontSize:12,color:"#52677b",display:"grid",gap:7}}>{f.l}<input className="field" placeholder={f.p} value={form[f.k]} onChange={e=>update(f.k,e.target.value)}/></label>)}
 </div><div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:24}}><Dialog.Close asChild><button className="soft-btn">انصراف</button></Dialog.Close><Dialog.Close asChild><button className="primary-btn" onClick={()=>{if(form.name.trim())onAdd(form)}}>ثبت مراجعه‌کننده</button></Dialog.Close></div>
 </Dialog.Content></Dialog.Portal></Dialog.Root>;
}