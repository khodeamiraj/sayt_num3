"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { products as allProducts } from '@/lib/products';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

function ProductCard({ product }: { product: typeof allProducts[0] }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            className="object-cover"
            data-ai-hint={product.image.hint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{product.specifications}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <Badge variant="secondary" className="text-base font-bold text-primary">
          {product.price > 0 ? `${product.price.toFixed(2)} تومان` : 'قیمت روز'}
        </Badge>
        <Button asChild variant="default" className="bg-primary hover:bg-primary/90">
          <Link href={`/products/${product.id}`}>مشاهده جزئیات</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return allProducts;
    return allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.specifications.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-primary">
          قطعه مناسب را، همین حالا پیدا کنید
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          کاتالوگ گسترده ما از قطعات خودرو با کیفیت بالا را مرور کنید.
        </p>
      </div>

      <div className="max-w-xl mx-auto">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="جستجو برای سیت، گیت، سرسیلندر و موارد دیگر..."
            className="w-full pr-10 h-12 text-base rounded-full shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="font-headline text-2xl font-semibold">محصولی یافت نشد</h2>
          <p className="text-muted-foreground mt-2">
            عبارات جستجوی خود را تغییر دهید.
          </p>
        </div>
      )}
    </div>
  );
}
