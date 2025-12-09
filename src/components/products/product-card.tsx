import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Shoe } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface ProductCardProps {
  shoe: Shoe;
}

export function ProductCard({ shoe }: ProductCardProps) {
  const image = getPlaceholderImage(shoe.images[0].id);

  return (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 bg-card/50 backdrop-blur-sm hover:shadow-primary/20 hover:shadow-2xl hover:-translate-y-2">
      <Link href={`/products/${shoe.id}`} className="flex flex-1 flex-col">
        <CardHeader className="p-0">
          <div className="relative aspect-square w-full transition-transform duration-300 group-hover:scale-105">
            <Image
              src={image.imageUrl}
              alt={shoe.name}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-4">
          <CardTitle className="text-lg">{shoe.name}</CardTitle>
          <CardDescription className="mt-1">{shoe.brand}</CardDescription>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-4 pt-0">
          <span className="text-lg font-semibold text-primary">{formatPrice(shoe.price)}</span>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm">{shoe.rating}</span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
