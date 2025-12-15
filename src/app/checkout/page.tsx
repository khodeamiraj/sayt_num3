"use client";

import React, { Suspense } from 'react';
import { useSearchParams, notFound } from 'next/navigation';
import { products } from '@/lib/products';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import { CheckoutForm } from './checkout-form';
import { Skeleton } from '@/components/ui/skeleton';

function CheckoutContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const quantity = parseInt(searchParams.get('quantity') || '1', 10);

  const product = products.find(p => p.id === productId);

  if (!productId || !product) {
    notFound();
  }

  const subtotal = product.price * quantity;
  const tax = subtotal * 0.09; // 9% tax
  const total = subtotal + tax;

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div className="md:order-2">
        <h1 className="font-headline text-3xl font-bold text-primary mb-6">خلاصه سفارش</h1>
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Image 
              src={product.image.src} 
              alt={product.image.alt}
              data-ai-hint={product.image.hint}
              width={80} 
              height={80} 
              className="rounded-md object-cover" 
            />
            <div>
              <CardTitle className="font-headline">{product.name}</CardTitle>
              <p className="text-muted-foreground">تعداد: {quantity}</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>جمع کل</span>
                <span>{subtotal.toFixed(2)} تومان</span>
              </div>
              <div className="flex justify-between">
                <span>مالیات (۹٪)</span>
                <span>{tax.toFixed(2)} تومان</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between font-bold text-lg border-t pt-4">
            <span>مبلغ قابل پرداخت</span>
            <span>{total.toFixed(2)} تومان</span>
          </CardFooter>
        </Card>
      </div>
      <div className="md:order-1">
        <h1 className="font-headline text-3xl font-bold text-primary mb-6">اطلاعات ارسال</h1>
        <CheckoutForm />
      </div>
    </div>
  );
}

function CheckoutSkeleton() {
  return (
     <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div className="md:order-2">
        <Skeleton className="h-8 w-1/2 mb-6" />
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Skeleton className="w-20 h-20 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-24" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
             <div className="flex justify-between">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
              </div>
               <div className="flex justify-between">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
              </div>
          </CardContent>
          <CardFooter className="pt-4 mt-4 border-t">
             <div className="flex justify-between w-full">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-6 w-1/4" />
              </div>
          </CardFooter>
        </Card>
      </div>
      <div className="md:order-1 space-y-6">
        <Skeleton className="h-8 w-1/2 mb-6" />
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
             <Skeleton className="h-11 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutSkeleton />}>
      <CheckoutContent />
    </Suspense>
  )
}
