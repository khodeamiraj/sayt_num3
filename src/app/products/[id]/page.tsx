"use client";

import { useState } from 'react';
import Image from 'next/image';
import { notFound, useParams, useRouter } from 'next/navigation';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }
  
  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };

  const handlePlaceOrder = () => {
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
          <p className="text-2xl font-semibold text-accent mt-2">${product.price.toFixed(2)}</p>
        </div>
        
        <div className="space-y-3">
          <h2 className="font-headline text-xl font-semibold">Specifications</h2>
          <p className="text-muted-foreground">{product.specifications}</p>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label htmlFor="quantity" className="font-medium">Quantity</label>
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
          
          <Button onClick={handlePlaceOrder} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Place Order
          </Button>
        </div>
      </div>
    </div>
  );
}
