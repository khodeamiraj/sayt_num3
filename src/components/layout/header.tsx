
"use client";

import Link from 'next/link';
import { Car, Wrench, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';

export function AppHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">
            فروشگاه قطعات خودرو
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/">خانه</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/admin" className="flex items-center gap-2">
              <Wrench className="h-4 w-4" />
              پنل مدیریت
            </Link>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">باز کردن منو</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[250px] sm:w-[300px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                      <Car className="h-6 w-6 text-primary" />
                      <span className="font-headline text-lg font-bold text-primary">
                        فروشگاه
                      </span>
                    </Link>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                      <span className="sr-only">بستن منو</span>
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex-grow p-4">
                  <ul className="space-y-2">
                    <li>
                      <SheetClose asChild>
                         <Link href="/" className="block w-full text-right p-3 rounded-md hover:bg-muted">
                           خانه
                         </Link>
                      </SheetClose>
                    </li>
                    <li>
                       <SheetClose asChild>
                          <Link href="/admin" className="flex items-center gap-2 w-full text-right p-3 rounded-md hover:bg-muted">
                            <Wrench className="h-4 w-4" />
                            پنل مدیریت
                          </Link>
                       </SheetClose>
                    </li>
                  </ul>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
