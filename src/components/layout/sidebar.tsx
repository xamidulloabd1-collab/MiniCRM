'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import {
  LayoutDashboard, Users, Building2, Target, Briefcase, Kanban,
  ShoppingCart, Package, Wrench, CheckSquare, Calendar, UserCog,
  MessageSquare, BarChart3, FileText, Settings, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { key: 'dashboard', href: '/dashboard', icon: LayoutDashboard },
  { key: 'customers', href: '/customers', icon: Users },
  { key: 'companies', href: '/companies', icon: Building2 },
  { key: 'leads', href: '/leads', icon: Target },
  { key: 'deals', href: '/deals', icon: Briefcase },
  { key: 'pipeline', href: '/pipeline', icon: Kanban },
  { key: 'orders', href: '/orders', icon: ShoppingCart },
  { key: 'products', href: '/products', icon: Package },
  { key: 'services', href: '/services', icon: Wrench },
  { key: 'tasks', href: '/tasks', icon: CheckSquare },
  { key: 'calendar', href: '/calendar', icon: Calendar },
  { key: 'team', href: '/team', icon: UserCog },
  { key: 'communications', href: '/communications', icon: MessageSquare },
  { key: 'analytics', href: '/analytics', icon: BarChart3 },
  { key: 'reports', href: '/reports', icon: FileText },
  { key: 'settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex flex-col border-r bg-card transition-all duration-200 ${collapsed ? 'w-16' : 'w-64'}`}
    >
      <div className="h-14 flex items-center justify-between px-3 border-b">
        {!collapsed && (
          <Link href="/dashboard" className="font-bold text-primary">
            MiniCRM
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded hover:bg-accent"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                active ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
              }`}
              title={collapsed ? t(item.key) : undefined}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">{t(item.key)}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
