import Link from "next/link";
import { ArrowLeft, Brain, ShieldCheck, UserRoundPlus, Sparkles } from "lucide-react";

export default function SignupPage() {
  return (
    <main className="auth-bg" dir="rtl">
      <section className="auth-layout">
        <div className="auth-form-panel">
          <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:11,textDecoration:"none",color:"#25364A",marginBottom:34,width:"fit-content"}}>
            <span className="brand-mark"><Brain size={23}/></span><strong style={{fontSize:23,letterSpacing:"-.5px"}}>AIPsy</strong>
          </Link>
          <div style={{color:"#388568",fontSize:13,fontWeight:700}}>به خانواده AIPsy بپیوندید</div>
          <h1 style={{fontSize:28,fontWeight:800,margin:"10px 0 8px",letterSpacing:"-.6px"}}>ساخت حساب کاربری</h1>
          <p style={{fontSize:14,color:"#6B7C90",lineHeight:2,margin:"0 0 24px"}}>برای ایجاد فضای کاری اختصاصی، اطلاعات اولیه خود را وارد کنید.</p>
          <form action="#" style={{display:"grid",gap:14}}>
            <label style={{fontSize:13,fontWeight:600,display:"grid",gap:8}}>نام و نام خانوادگی
              <input className="ui-control" style={{height:48}} placeholder="نام کامل شما" autoComplete="name"/>
            </label>
            <label style={{fontSize:13,fontWeight:600,display:"grid",gap:8}}>شماره موبایل
              <input className="ui-control" style={{height:48,direction:"ltr",textAlign:"right"}} placeholder="09xxxxxxxxx" inputMode="tel" autoComplete="tel"/>
            </label>
            <label style={{fontSize:13,fontWeight:600,display:"grid",gap:8}}>حوزه فعالیت
              <select className="ui-control" style={{height:48}} defaultValue=""><option value="" disabled>حوزه تخصصی خود را انتخاب کنید</option><option>روان‌شناس بالینی</option><option>مشاور</option><option>کارآموز / دانشجو</option><option>مرکز مشاوره</option></select>
            </label>
            <button className="primary-btn" type="button" style={{height:50,display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:4}}>ادامه ثبت‌نام <ArrowLeft size={17}/></button>
          </form>
          <div className="auth-note" style={{marginTop:18}}><ShieldCheck size={19} color="#388568" style={{flexShrink:0,marginTop:2}}/><span>پس از تکمیل فرم، شماره موبایل برای تأیید هویت استفاده می‌شود. ارسال پیامک در مرحله اتصال بک‌اند فعال خواهد شد.</span></div>
          <p style={{textAlign:"center",fontSize:13,color:"#6B7C90",marginTop:24}}>قبلاً حساب ساخته‌اید؟ <Link href="/login" style={{color:"#356A9A",fontWeight:700,textDecoration:"none"}}>وارد شوید</Link></p>
        </div>
        <aside className="auth-visual">
          <div className="auth-orb"/>
          <div style={{position:"relative",zIndex:1}}><div style={{display:"flex",alignItems:"center",gap:10,fontSize:13,color:"#d7eaf0"}}><UserRoundPlus size={17}/> شروعی برای مدیریت بهتر</div>
            <h2 style={{fontSize:30,lineHeight:1.8,fontWeight:800,marginTop:34,maxWidth:390}}>فضایی منظم‌تر برای همراهی با مراجعان</h2>
            <p style={{fontSize:14,lineHeight:2.2,color:"#d4e5e9",maxWidth:360}}>یادداشت‌ها و اطلاعات جلسات را ساختارمند نگه دارید و زمان بیشتری برای ارتباط درمانی داشته باشید.</p>
          </div>
          <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:9,fontSize:12,color:"#c4d9df"}}><Sparkles size={15}/> ساده، آرام و متمرکز بر درمان</div>
        </aside>
      </section>
    </main>
  );
}
