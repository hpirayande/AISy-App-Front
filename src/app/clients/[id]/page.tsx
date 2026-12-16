import Link from "next/link";
import { ArrowLeft, Eye, FileText } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { ClientInfoCard, sampleClient } from "@/components/client-info-card";

const rows = [
  { label: "علائم", value: "اضطراب، بی‌خوابی، کاهش تمرکز و نگرانی مداوم" },
  { label: "تشخیص افتراقی", value: "اختلال افسردگی اساسی، اختلال سازگاری، اختلال اضطراب فراگیر" },
  { label: "تشخیص نهایی", value: "اختلال اضطراب فراگیر" },
  { label: "عوامل مؤثر", value: "محیط: فشار کاری و استرس شغلی | خانواده: حمایت ناکافی و تعارض خانوادگی | فرد: کمال‌گرایی و حساسیت بالا" },
  { label: "اطلاعات تکمیلی ضروری", value: "مصرف داروی خاص ندارد؛ سابقه خانوادگی اختلال گزارش شده است." },
  { label: "برنامه درمان", value: "روان‌درمانی شناختی‌رفتاری، تمرین‌های آرام‌سازی و بهداشت خواب" },
  { label: "پیشنهادی", value: "با توجه به انگیزه و همکاری مراجعه‌کننده، پیش‌آگهی مطلوب است." },
];

export default async function ClientRecordPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <div className="app-shell"><AppSidebar active="مراجعان"/><main className="main-area">
    <header className="topbar"><div><strong>درمانگر</strong><div style={{ color: "#8191a1", fontSize: 12, marginTop: 4 }}>فضای کاری من</div></div><div style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ fontWeight: 700 }}>دکتر سارا احمدی</span><div className="avatar">س</div></div></header>
    <section className="content">
      <div style={{ textAlign: "right", marginBottom: 22 }}><div style={{ fontSize: 12, color: "#8191a1", marginBottom: 8 }}>مراجعان / {sampleClient.name}</div><h1 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>پرونده مراجعه‌کننده</h1></div>
      <div className="record-layout">
        <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
          <Link className="primary-btn" href={`/clients/${id}/sessions/new`} style={{ display: "flex", justifyContent: "center", alignItems: "center", textDecoration: "none", padding: 15 }}>＋ ثبت جلسه</Link>
          <ClientInfoCard/>
        </div>
        <section className="panel" style={{ padding: 22, minWidth: 0 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: "2px 0 24px" }}>خلاصه پرونده</h2>
          <div style={{ border: "1px solid #DCE6F0", borderRadius: 13, overflow: "hidden" }}>
            {rows.map((row, i) => <div key={row.label} style={{ display: "grid", gridTemplateColumns: "minmax(130px, 22%) 1fr", borderBottom: i === rows.length - 1 ? 0 : "1px solid #e6edf4", minHeight: i === 3 ? 100 : 55 }}>
              <div style={{ background: "#EAF4FF", padding: "16px 14px", display: "flex", alignItems: "center", fontSize: 13, fontWeight: 700 }}>{row.label}</div>
              <div style={{ padding: "15px 18px", display: "flex", alignItems: "center", fontSize: 13, lineHeight: 2, color: "#43566a" }}>{row.value}</div>
            </div>)}
          </div>
          <Link href={`/clients/${id}/record`} className="outline-action" style={{ marginTop: 28 }}><Eye size={18}/> مشاهده کل پرونده <ArrowLeft size={18}/></Link>
          <p style={{ fontSize: 11, color: "#91a0ae", margin: "16px 0 0", display: "flex", alignItems: "center", gap: 7 }}><FileText size={14}/> محتوای این خلاصه نمونه است و باید توسط درمانگر بررسی و تکمیل شود.</p>
        </section>
      </div>
    </section>
  </main></div>;
}
