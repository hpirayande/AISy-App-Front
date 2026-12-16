import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { ClientInfoCard } from "@/components/client-info-card";
export default async function ClinicalRecordPage({ params }: { params: Promise<{ id: string }> }) {
 const { id } = await params;
 return <div className="app-shell"><AppSidebar active="مراجعان"/><main className="main-area"><header className="topbar"><strong>پرونده درمانی</strong><span style={{ color: "#6B7C90", fontSize: 13 }}>دکتر سارا احمدی</span></header><section className="content"><div className="record-layout"><ClientInfoCard/><div className="panel" style={{ padding: 30 }}><Link href={`/clients/${id}`} className="outline-action" style={{ marginBottom: 24 }}><ArrowRight size={18}/> بازگشت به خلاصه پرونده</Link><div style={{ textAlign: "center", padding: "70px 20px", color: "#6B7C90" }}><FileText size={42}/><h1 style={{ color: "#25364A", fontSize: 22 }}>پرونده کامل مراجعه‌کننده</h1><p>بخش‌های شش‌گانه پرونده درمانی در مرحله بعدی پیاده‌سازی می‌شوند.</p></div></div></div></section></main></div>;
}
