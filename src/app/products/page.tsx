'use client';

import { useState } from 'react';
import { shoes } from '@/lib/data';
import { ProductCard } from '@/components/products/product-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import type { Shoe } from '@/lib/types';

type SortOption = 'price-asc' | 'price-desc' | 'rating-desc';
const categories = ['All', 'Running', 'Lifestyle', 'Basketball', 'Formal'];

export default function ProductsPage() {
  const [filteredShoes, setFilteredShoes] = useState<Shoe[]>(shoes);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOption, setSortOption] = useState<SortOption>('rating-desc');

  const handleFilter = (category: string) => {
    setActiveCategory(category);
    let tempShoes =
      category === 'All'
        ? shoes
        : shoes.filter((shoe) => shoe.category === category);
    sortShoes(sortOption, tempShoes);
  };

  const handleSort = (value: SortOption) => {
    setSortOption(value);
    sortShoes(value, [...filteredShoes]);
  };

  const sortShoes = (option: SortOption, shoesToSort: Shoe[]) => {
    const sorted = [...shoesToSort].sort((a, b) => {
      switch (option) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating-desc':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
    setFilteredShoes(sorted);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-center font-headline text-4xl font-bold">
        Our Collection
      </h1>
      <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              onClick={() => handleFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="w-full md:w-auto">
          <Select onValueChange={handleSort} defaultValue={sortOption}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating-desc">Popularity</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredShoes.map((shoe) => (
          <ProductCard key={shoe.id} shoe={shoe} />
        ))}
      </div>
    </div>
  );
}
