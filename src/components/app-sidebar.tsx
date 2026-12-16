"use client";
import { useState } from "react";
import Link from "next/link";
import { Brain, LayoutDashboard, Users, ClipboardList, CalendarDays, Settings, LifeBuoy, PanelRightClose, PanelRightOpen } from "lucide-react";

const items = [
  { href: "/", label: "داشبورد", icon: LayoutDashboard },
  { href: "/clients", label: "مراجعان", icon: Users },
  { href: "/sessions", label: "جلسات", icon: CalendarDays },
  { href: "/records", label: "پرونده‌های درمانی", icon: ClipboardList },
  { href: "/settings", label: "تنظیمات", icon: Settings },
];

export function AppSidebar({ active = "مراجعان" }: { active?: string }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-heading">
        <div className="brand">
          <div className="brand-mark"><Brain size={23}/></div>
          <span>AIPsy</span>
        </div>
        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "باز کردن منو" : "جمع کردن منو"}
          aria-expanded={!collapsed}
          title={collapsed ? "باز کردن منو" : "جمع کردن منو"}
        >
          {collapsed ? <PanelRightOpen size={18}/> : <PanelRightClose size={18}/>}
        </button>
      </div>

      <div className="sidebar-caption">فضای کاری درمانگر</div>
      <nav aria-label="منوی اصلی">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            className={`nav-link ${active === label ? "active" : ""}`}
            href={href}
            key={href}
            title={collapsed ? label : undefined}
            aria-current={active === label ? "page" : undefined}
          >
            <Icon size={19}/><span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-link" href="#" title={collapsed ? "راهنما و پشتیبانی" : undefined}>
          <LifeBuoy size={19}/><span>راهنما و پشتیبانی</span>
        </a>
        <div className="sidebar-version">نسخه آزمایشی · AIPsy</div>
      </div>
    </aside>
  );
}
