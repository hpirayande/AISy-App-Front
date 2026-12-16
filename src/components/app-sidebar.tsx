"use client";
import Link from "next/link";
import { Brain, LayoutDashboard, Users, ClipboardList, CalendarDays, Settings, LifeBuoy } from "lucide-react";
const items = [
  { href: "/", label: "داشبورد", icon: LayoutDashboard },
  { href: "/clients", label: "مراجعان", icon: Users },
  { href: "/sessions", label: "جلسات", icon: CalendarDays },
  { href: "/records", label: "پرونده‌های درمانی", icon: ClipboardList },
  { href: "/settings", label: "تنظیمات", icon: Settings }
];
export function AppSidebar({ active = "مراجعان" }: { active?: string }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Brain size={23}/></div><span>AIPsy</span></div>
    <div style={{fontSize:11,color:"#9dbbc4",padding:"0 14px 12px"}}>فضای کاری درمانگر</div>
    <nav>{items.map(({href,label,icon:Icon})=><Link className={`nav-link ${active===label?"active":""}`} href={href} key={href}><Icon size={19}/><span>{label}</span></Link>)}</nav>
    <div style={{marginTop:"auto"}}><a className="nav-link" href="#"><LifeBuoy size={19}/><span>راهنما و پشتیبانی</span></a><div style={{borderTop:"1px solid #ffffff22",margin:"18px 8px",padding:"18px 8px 0",fontSize:12,color:"#c4d9df"}}>نسخه آزمایشی · AIPsy</div></div>
  </aside>;
}