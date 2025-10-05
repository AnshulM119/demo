'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2,
  Bell,
  HardDrive,
  LayoutDashboard,
  Map,
  Settings,
  BrainCircuit,
  Bot,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/lib/types';
import { cn } from '@/lib/utils';

const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { title: 'Real-time Monitor', href: '/monitor', icon: HardDrive },
  { title: 'Predictions', href: '/predictions', icon: BrainCircuit },
  { title: 'Site Map', href: '/map', icon: Map },
  { title: 'KPIs / SDG Report', href: '/kpis', icon: BarChart2 },
  { title: 'Alerts', href: '/alerts', icon: Bell },
  { title: 'Settings', href: '/settings', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Bot className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-semibold font-headline">SmartOps</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive =
              item.href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(item.href);
            return (
              <SidebarMenuItem key={item.title}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={isActive}
                    className={cn('w-full justify-start', {
                      'bg-primary/10 text-primary dark:bg-primary/20': isActive,
                    })}
                    tooltip={item.title}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="truncate">{item.title}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="p-4 text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} SmartOps Inc.
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
