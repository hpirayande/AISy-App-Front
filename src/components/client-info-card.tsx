import { CalendarDays, UserRound } from "lucide-react";

export type ClientProfile = {
  name: string;
  age: string;
  status: string;
  job: string;
  diagnosis: string;
  risk: string;
  sessions: string;
  lastVisit: string;
};

export const sampleClient: ClientProfile = {
  name: "علی محمدی",
  age: "۳۳ سال",
  status: "متأهل",
  job: "کارمند",
  diagnosis: "اختلال اضطراب فراگیر",
  risk: "متوسط",
  sessions: "۵ جلسه",
  lastVisit: "۱۴۰۳/۰۸/۲۰",
};

export function ClientInfoCard({ client = sampleClient }: { client?: ClientProfile }) {
  const rows = [
    ["سن", client.age], ["وضعیت تأهل", client.status], ["شغل", client.job], ["تشخیص", client.diagnosis],
  ];
  return (
    <aside className="panel" style={{ padding: 22, height: "fit-content" }}>
      <h2 style={{ fontSize: 17, fontWeight: 800, margin: "0 0 22px" }}>اطلاعات مراجعه‌کننده</h2>
      <div style={{ display: "grid", placeItems: "center", marginBottom: 12 }}>
        <div style={{ width: 92, height: 92, borderRadius: "50%", display: "grid", placeItems: "center", color: "#1687ce", background: "#EAF4FF", boxShadow: "inset 0 0 0 8px #f4f9ff" }}><UserRound size={48} strokeWidth={1.6}/></div>
      </div>
      <h3 style={{ textAlign: "center", fontSize: 19, fontWeight: 800, margin: "10px 0 4px" }}>{client.name}</h3>
      <p style={{ textAlign: "center", fontSize: 12, color: "#8191a1", margin: "0 0 20px" }}>اطلاعات فردی و وضعیت درمان</p>
      <div style={{ display: "grid", gap: 15 }}>
        {rows.map(([label, value]) => <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 12 }}><span style={{ color: "#8191a1" }}>{label}</span><strong style={{ textAlign: "left" }}>{value}</strong></div>)}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}><span style={{ color: "#8191a1" }}>ریسک</span><span style={{ background: "#FFF4E5", color: "#94631D", borderRadius: 7, padding: "6px 12px" }}>{client.risk}</span></div>
      </div>
      <div style={{ height: 1, background: "#e5edf4", margin: "22px 0" }}/>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ background: "#F5F9FD", borderRadius: 12, padding: 12, textAlign: "center" }}><div style={{ color: "#8191a1", fontSize: 11 }}>آخرین مراجعه</div><strong style={{ display: "block", fontSize: 12, marginTop: 8 }}>{client.lastVisit}</strong></div>
        <div style={{ background: "#F5F9FD", borderRadius: 12, padding: 12, textAlign: "center" }}><div style={{ color: "#8191a1", fontSize: 11 }}>تعداد جلسات</div><strong style={{ display: "block", fontSize: 12, marginTop: 8 }}>{client.sessions}</strong></div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#8191a1", fontSize: 11, marginTop: 14 }}><CalendarDays size={14}/> اطلاعات نمونه برای نمایش رابط کاربری</div>
    </aside>
  );
}
