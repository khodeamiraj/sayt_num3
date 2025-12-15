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
      title: 'Price Updated',
      description: `The price for ${product.name} has been set to $${product.price.toFixed(2)}.`,
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-4xl font-bold text-primary">Admin Panel</h1>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Manage Product Prices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">Product Name</TableHead>
                  <TableHead>Current Price</TableHead>
                  <TableHead className="w-[150px]">New Price</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map(product => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>${product.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        defaultValue={product.price.toFixed(2)}
                        onChange={(e) => handlePriceChange(product.id, e.target.value)}
                        step="0.01"
                        className="w-28"
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        size="sm" 
                        onClick={() => handleSaveChanges(product)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Save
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
