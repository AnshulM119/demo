'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/theme-toggle';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { NavItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  BarChart2,
  Bell,
  BrainCircuit,
  Bot,
  HardDrive,
  LayoutDashboard,
  Map,
  Settings,
} from 'lucide-react';

const navItems: NavItem[] = [
  { title: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { title: 'Monitor', href: '/monitor', icon: HardDrive },
  { title: 'Predictions', href: '/predictions', icon: BrainCircuit },
  { title: 'Map', href: '/map', icon: Map },
  { title: 'Reports', href: '/kpis', icon: BarChart2 },
];

export function AppHeader() {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <Link href="/dashboard" className="flex items-center gap-2">
        <Bot className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-semibold font-headline">SMARTOPS</h1>
      </Link>

      <nav className="ml-10 hidden items-center gap-6 text-sm font-medium md:flex">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                'transition-colors hover:text-foreground/80',
                isActive ? 'text-foreground' : 'text-foreground/60'
              )}
            >
              <span
                className={cn(
                  'border-b-2 border-transparent py-1',
                  isActive && 'border-primary'
                )}
              >
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-4">
        <ThemeToggle />
        <Button variant="ghost" size="icon" className='h-8 w-8'>
            <Bell className="h-5 w-5" />
            <span className='sr-only'>View notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                {userAvatar && (
                  <AvatarImage
                    src={userAvatar.imageUrl}
                    alt="User Avatar"
                    data-ai-hint={userAvatar.imageHint}
                  />
                )}
                <AvatarFallback>SO</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link href="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
             <DropdownMenuItem asChild>
                <Link href="/login">Logout</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
