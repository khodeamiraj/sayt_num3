"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams, useRouter } from 'next/navigation';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, ShoppingCart, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const { toast } = useToast();

  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    notFound();
  }
  
  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };

  const handleAddToCart = () => {
    // In a real app, you'd add this to a global cart state.
    console.log(`Added ${quantity} of ${product.name} to cart.`);
    toast({
      title: 'محصول به سبد خرید اضافه شد',
      description: `${quantity} عدد از "${product.name}" به سبد خرید شما اضافه شد.`,
    });
    setAddedToCart(true);
  };
  
  const handleGoToCheckout = () => {
    router.push(`/checkout?productId=${product.id}&quantity=${quantity}`);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div className="animate-fade-in">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="relative aspect-video">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                className="object-cover"
                data-ai-hint={product.image.hint}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-6 animate-fade-in-delay">
        <div>
          <h1 className="font-headline text-4xl font-bold text-primary">{product.name}</h1>
          <p className="text-2xl font-semibold text-accent mt-2">{product.price > 0 ? `${product.price.toFixed(2)} تومان` : 'قیمت روز'}</p>
        </div>
        
        <div className="space-y-3">
          <h2 className="font-headline text-xl font-semibold">مشخصات</h2>
          <p className="text-muted-foreground">{product.specifications}</p>
        </div>
        
        <div className="space-y-4">
          {!addedToCart ? (
            <>
              <div className="flex items-center gap-4">
                <label htmlFor="quantity" className="font-medium">تعداد</label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center h-10"
                    min="1"
                  />
                  <Button variant="outline" size="icon" onClick={() => handleQuantityChange(1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <Button onClick={handleAddToCart} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                <ShoppingCart className="ml-2 h-5 w-5" />
                افزودن به سبد خرید
              </Button>
            </>
          ) : (
            <Card className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="font-semibold text-green-800 dark:text-green-300">محصول به سبد خرید اضافه شد!</p>
                 <div className="mt-4 flex flex-col sm:flex-row gap-2">
                    <Button onClick={handleGoToCheckout} size="lg" className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
                      مشاهده سبد خرید
                    </Button>
                    <Button asChild variant="outline" size="lg" className="flex-1">
                      <Link href="/">ادامه خرید</Link>
                    </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
