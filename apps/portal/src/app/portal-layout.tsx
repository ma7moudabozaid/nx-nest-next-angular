'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Navbar, 
  NavbarBrand, 
  NavbarContent, 
  NavbarItem,
} from '@heroui/navbar';
import { Link } from '@heroui/link';
import { Button } from '@heroui/button';
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from '@heroui/dropdown';
import { Avatar } from '@heroui/avatar';
import { useAuthStore } from '@saas/portal-auth-data-access';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, token, logout } = useAuthStore();

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && !token && pathname !== '/login') {
      router.push('/login');
    }
  }, [token, pathname, router, hydrated]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <p className="text-primary font-medium animate-pulse">Initialising Portal...</p>
        </div>
      </div>
    );
  }
  if (!token && pathname !== '/login') return null;
  if (pathname === '/login') return <>{children}</>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar maxWidth="xl" isBordered>
        <NavbarBrand>
          <p className="font-bold text-inherit text-2xl tracking-tight text-primary">PORTAL</p>
        </NavbarBrand>
        
        <NavbarContent className="hidden sm:flex gap-8" justify="center">
          <NavbarItem isActive={pathname === '/'}>
            <Link color={pathname === '/' ? 'primary' : 'foreground'} href="/" className="font-medium">
              Dashboard
            </Link>
          </NavbarItem>
          <NavbarItem isActive={pathname === '/products'}>
            <Link color={pathname === '/products' ? 'primary' : 'foreground'} href="/products" className="font-medium">
              Products
            </Link>
          </NavbarItem>
          <NavbarItem isActive={pathname === '/categories'}>
            <Link color={pathname === '/categories' ? 'primary' : 'foreground'} href="/categories" className="font-medium">
              Categories
            </Link>
          </NavbarItem>
        </NavbarContent>

        <NavbarContent justify="end">
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                isBordered
                as="button"
                className="transition-transform"
                color="primary"
                name={user?.name || 'User'}
                size="sm"
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile" className="h-14 gap-2">
                <p className="font-semibold">Signed in as</p>
                <p className="font-semibold">{user?.email}</p>
              </DropdownItem>
              <DropdownItem key="settings">My Settings</DropdownItem>
              <DropdownItem key="logout" color="danger" onPress={handleLogout}>
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </NavbarContent>
      </Navbar>

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} SaaS Monorepo Portal. Powered by HeroUI.
        </div>
      </footer>
    </div>
  );
}
