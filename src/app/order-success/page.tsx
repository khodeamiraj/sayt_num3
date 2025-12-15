import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-3 rounded-full">
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl mt-4">سفارش شما با موفقیت ثبت شد!</CardTitle>
          <CardDescription>
            از خرید شما متشکریم. سفارش شما در حال پردازش است و به زودی تأییدیه آن را دریافت خواهید کرد.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full">
            <Link href="/">ادامه خرید</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
