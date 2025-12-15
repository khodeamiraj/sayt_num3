"use client";

import { useState, useMemo, useRef, useEffect } from 'react';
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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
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
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return [];
    return allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.specifications.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const displayedProducts = searchTerm ? filteredProducts : allProducts;
  const showSuggestions = searchTerm.length > 0 && isSearchFocused;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchWrapperRef]);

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

      <div className="max-w-xl mx-auto" ref={searchWrapperRef}>
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="جستجو برای سیت، گیت، سرسیلندر و موارد دیگر..."
            className="w-full pr-10 h-12 text-base rounded-full shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
          />
          {showSuggestions && (
            <div className="absolute z-10 top-full mt-2 w-full bg-card border rounded-lg shadow-lg max-h-80 overflow-y-auto">
              {filteredProducts.length > 0 ? (
                <ul>
                  {filteredProducts.slice(0, 10).map(product => (
                    <li key={product.id}>
                      <Link 
                        href={`/products/${product.id}`} 
                        className="flex items-center gap-4 p-3 hover:bg-muted"
                        onClick={() => setIsSearchFocused(false)}
                      >
                        <Image 
                          src={product.image.src}
                          alt={product.image.alt}
                          width={40}
                          height={40}
                          className="rounded-md object-cover"
                        />
                        <div className="flex-grow">
                           <p className="font-semibold text-sm">{product.name}</p>
                           <p className="text-xs text-muted-foreground truncate">{product.specifications}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                 <p className="p-4 text-center text-sm text-muted-foreground">محصولی یافت نشد</p>
              )}
            </div>
          )}
        </div>
      </div>

      {displayedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedProducts.map(product => (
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
