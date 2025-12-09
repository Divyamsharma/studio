import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { featuredShoes } from '@/lib/data';
import { ProductCard } from '@/components/products/product-card';

export default function Home() {
  const heroImage = getPlaceholderImage('hero');
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] w-full text-white">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-4xl font-bold tracking-widest md:text-6xl">
            WALK THE VOID.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Discover exclusive footwear that defines your every stride. Unmatched
            style, unparalleled comfort.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold tracking-wider md:text-4xl">
            Featured Collection
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredShoes.map((shoe) => (
              <ProductCard key={shoe.id} shoe={shoe} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
