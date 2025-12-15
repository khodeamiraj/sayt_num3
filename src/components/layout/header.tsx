import Link from 'next/link';
import { Car, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AppHeader() {
  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">
            فروشگاه قطعات خودرو
          </span>
        </Link>
        <nav className="flex items-center gap-4">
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
      </div>
    </header>
  );
}
