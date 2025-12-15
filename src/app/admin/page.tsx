"use client";

import { useState } from 'react';
import { products as initialProducts } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const { toast } = useToast();

  const handlePriceChange = (productId: string, newPrice: string) => {
    const priceValue = parseFloat(newPrice);
    if (isNaN(priceValue)) return;

    setProducts(currentProducts =>
      currentProducts.map(p => (p.id === productId ? { ...p, price: priceValue } : p))
    );
  };

  const handleSaveChanges = (product: Product) => {
    // In a real app, this would be an API call to update the product.
    console.log('Saving product:', product);
    toast({
      title: 'قیمت به‌روزرسانی شد',
      description: `قیمت ${product.name} به ${product.price.toFixed(2)} تومان تغییر یافت.`,
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-4xl font-bold text-primary">پنل مدیریت</h1>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">مدیریت قیمت محصولات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-x-auto">
            <Table className="min-w-[600px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">نام محصول</TableHead>
                  <TableHead>قیمت فعلی</TableHead>
                  <TableHead className="w-[150px]">قیمت جدید</TableHead>
                  <TableHead className="text-left">عملیات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map(product => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.price.toFixed(2)} تومان</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        defaultValue={product.price.toFixed(2)}
                        onChange={(e) => handlePriceChange(product.id, e.target.value)}
                        step="0.01"
                        className="w-28"
                      />
                    </TableCell>
                    <TableCell className="text-left">
                      <Button 
                        size="sm" 
                        onClick={() => handleSaveChanges(product)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        ذخیره
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
