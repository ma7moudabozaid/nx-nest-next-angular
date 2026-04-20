'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Link, 
  Button, 
  Dropdown, 
  DropdownTrigger, 
  DropdownMenu, 
  DropdownItem, 
  Avatar 
} from '@heroui/react';
import { useAuthStore } from '@saas/portal-auth-data-access';
import { useCartStore } from '@saas/portal-cart';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, token, logout } = useAuthStore();
  const cartItems = useCartStore((state) => state.items);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && !token && !pathname.startsWith('/auth')) {
      router.push('/auth/login');
    }
  }, [token, pathname, router, hydrated]);

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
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
  if (!token && !pathname.startsWith('/auth')) return null;
  if (pathname.startsWith('/auth')) return <>{children}</>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <p className="font-bold text-2xl tracking-tight text-primary">PORTAL</p>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link 
                href="/" 
                className={`text-sm font-medium transition-colors ${pathname === '/' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Dashboard
              </Link>
              <Link 
                href="/products" 
                className={`text-sm font-medium transition-colors ${pathname === '/products' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Products
              </Link>
              <Link 
                href="/categories" 
                className={`text-sm font-medium transition-colors ${pathname === '/categories' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Categories
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative cursor-pointer flex items-center p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {hydrated && cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center translate-x-1 -translate-y-1">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>

            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <div className="p-1 cursor-pointer">
                  <Avatar color="primary" size="sm" className="transition-transform ring-2 ring-primary/20">
                    <Avatar.Image src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                    <Avatar.Fallback>{user?.name?.[0] || 'U'}</Avatar.Fallback>
                  </Avatar>
                </div>
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2" textValue={`Signed in as ${user?.email}`}>
                  <p className="font-semibold text-xs text-gray-500">Signed in as</p>
                  <p className="font-bold">{user?.email}</p>
                </DropdownItem>
                <DropdownItem key="orders" href="/orders" textValue="My Orders">My Orders</DropdownItem>
                <DropdownItem key="logout" color="danger" onPress={handleLogout} textValue="Log Out">
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
      </header>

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
