import { notFound } from 'next/navigation';
import Image from 'next/image';
import { shoes } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { AddToCartForm } from './_components/add-to-cart-form';
import AiRecommendations from './_components/ai-recommendations';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  return shoes.map((shoe) => ({
    id: shoe.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const shoe = shoes.find((s) => s.id === params.id);

  if (!shoe) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {shoe.images.map((img, index) => {
                const image = getPlaceholderImage(img.id);
                return (
                  <CarouselItem key={index}>
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                      <Image
                        src={image.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>

        <div>
          <h1 className="font-headline text-4xl font-bold">{shoe.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{shoe.brand}</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-3xl font-bold text-primary">
              {formatPrice(shoe.price)}
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(shoe.rating)
                      ? 'fill-primary text-primary'
                      : 'text-muted-foreground'
                  }`}
                />
              ))}
              <span className="ml-1 text-muted-foreground">({shoe.rating})</span>
            </div>
          </div>
          <p className="mt-6 text-foreground/80">{shoe.description}</p>
          <Separator className="my-8" />
          <AddToCartForm shoe={shoe} />
        </div>
      </div>
      <div className="mt-16">
        <AiRecommendations shoeDescription={shoe.description} />
      </div>
    </div>
  );
}
