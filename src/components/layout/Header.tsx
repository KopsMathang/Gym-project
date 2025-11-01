'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Dumbbell, LogIn, LogOut } from 'lucide-react';

import { GYM_NAME } from '@/lib/config';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/hooks/use-auth';
import { LoginDialog } from '@/components/layout/LoginDialog';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-lg">{GYM_NAME}</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'transition-colors hover:text-primary',
                  pathname === href ? 'text-primary' : 'text-foreground/60'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-1 items-center justify-end space-x-2">
            {user?.isAdmin ? (
              <Button variant="ghost" onClick={logout}>
                <LogOut />
                <span className="ml-2">Admin Logout</span>
              </Button>
            ) : (
              <Button variant="ghost" onClick={() => setIsLoginOpen(true)}>
                <LogIn />
                <span className="ml-2">Admin Login</span>
              </Button>
            )}

            <Button asChild className="hidden md:flex bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/contact">Join Now</Link>
            </Button>

            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Navigation</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <div className="flex flex-col space-y-6 p-4">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                      <Dumbbell className="h-6 w-6 text-primary" />
                      <span className="font-bold font-headline text-lg">{GYM_NAME}</span>
                    </Link>
                    <nav className="flex flex-col space-y-2">
                      {navLinks.map(({ href, label }) => (
                        <Link
                          key={href}
                          href={href}
                          className={cn(
                            'text-lg p-2 rounded-md transition-colors hover:bg-muted',
                            pathname === href ? 'font-semibold text-primary' : 'text-foreground'
                          )}
                        >
                          {label}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <LoginDialog isOpen={isLoginOpen} onOpenChange={setIsLoginOpen} />
    </>
  );
}
