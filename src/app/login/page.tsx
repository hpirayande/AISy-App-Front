import Link from "next/link";
import { ArrowLeft, Brain, ShieldCheck, LockKeyhole, Sparkles } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="auth-bg" dir="rtl">
      <section className="auth-layout">
        <div className="auth-form-panel">
          <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:11,textDecoration:"none",color:"#25364A",marginBottom:46,width:"fit-content"}}>
            <span className="brand-mark"><Brain size={23}/></span><strong style={{fontSize:23,letterSpacing:"-.5px"}}>AIPsy</strong>
          </Link>
          <div style={{color:"#356A9A",fontSize:13,fontWeight:700}}>خوش برگشتید</div>
          <h1 style={{fontSize:28,fontWeight:800,margin:"10px 0 8px",letterSpacing:"-.6px"}}>ورود به حساب کاربری</h1>
          <p style={{fontSize:14,color:"#6B7C90",lineHeight:2,margin:"0 0 30px"}}>برای ادامه فعالیت و دسترسی به فضای کاری خود، شماره موبایلتان را وارد کنید.</p>
          <form action="#" style={{display:"grid",gap:17}}>
            <label style={{fontSize:13,fontWeight:600,display:"grid",gap:9}}>شماره موبایل
              <input className="ui-control" style={{direction:"ltr",textAlign:"right",height:50}} placeholder="09xxxxxxxxx" inputMode="tel" autoComplete="tel"/>
            </label>
            <button className="primary-btn" type="button" style={{height:50,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>دریافت کد ورود <ArrowLeft size={17}/></button>
          </form>
          <div className="auth-note" style={{marginTop:22}}><ShieldCheck size={19} color="#388568" style={{flexShrink:0,marginTop:2}}/><span>برای حفظ امنیت حساب، ورود با رمز یک‌بارمصرف انجام می‌شود. اتصال سرویس پیامک در مرحله یکپارچه‌سازی بک‌اند انجام خواهد شد.</span></div>
          <p style={{textAlign:"center",fontSize:13,color:"#6B7C90",marginTop:30}}>حساب کاربری ندارید؟ <Link href="/signup" style={{color:"#356A9A",fontWeight:700,textDecoration:"none"}}>ثبت‌نام کنید</Link></p>
        </div>
        <aside className="auth-visual">
          <div className="auth-orb"/>
          <div style={{position:"relative",zIndex:1}}><div style={{display:"flex",alignItems:"center",gap:10,fontSize:13,color:"#d7eaf0"}}><Sparkles size={17}/> همراه حرفه‌ای مسیر درمان</div>
            <h2 style={{fontSize:30,lineHeight:1.8,fontWeight:800,marginTop:34,maxWidth:390}}>تمرکز شما بر درمان؛ نظم پرونده‌ها با AIPsy</h2>
            <p style={{fontSize:14,lineHeight:2.2,color:"#d4e5e9",maxWidth:360}}>ابزاری برای ثبت، سازمان‌دهی و مرور یادداشت‌های بالینی در یک فضای یکپارچه.</p>
          </div>
          <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:9,fontSize:12,color:"#c4d9df"}}><LockKeyhole size={15}/> فضای کاری امن و محرمانه</div>
        </aside>
      </section>
    </main>
  );
}
