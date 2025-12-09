'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/cart/cart-provider';
import type { Shoe } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';

const SIZES = [7, 8, 9, 10, 11, 12, 13];

export function AddToCartForm({ shoe }: { shoe: Shoe }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(shoe, selectedSize);
      toast({
        title: 'Added to cart!',
        description: `${shoe.name} (Size: ${selectedSize})`,
      });
    } else {
      toast({
        title: 'Please select a size',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4 text-sm font-medium text-muted-foreground">
          Select Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <Button
              key={size}
              variant={selectedSize === size ? 'default' : 'outline'}
              onClick={() => setSelectedSize(size)}
              className="w-16"
            >
              {size}
            </Button>
          ))}
        </div>
      </div>
      <Button size="lg" onClick={handleAddToCart} className="w-full">
        <ShoppingCart className="mr-2 h-5 w-5" />
        Add to Cart
      </Button>
    </div>
  );
}
