'use client';

import { useState } from 'react';
import { furnitureItems, Furniture } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Filters = {
  style: string;
  color: string;
  price: string;
};

const styles = ['Toate', 'Modern', 'Clasic', 'Minimalist', 'Industrial'];
const colors = ['Toate', 'Alb', 'Negru', 'Gri', 'Stejar', 'Verde'];

export default function FurnitureCatalog() {
  const [filters, setFilters] = useState<Filters>({
    style: 'Toate',
    color: 'Toate',
    price: 'Toate',
  });

  const handleFilterChange = (filterType: keyof Filters) => (value: string) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
  };

  const filteredItems = furnitureItems.filter((item) => {
    const styleMatch = filters.style === 'Toate' || item.details.style === filters.style;
    const colorMatch = filters.color === 'Toate' || item.details.color === filters.color;
    return styleMatch && colorMatch;
  }).sort((a, b) => {
    if (filters.price === 'crescator') {
      return a.price - b.price;
    }
    if (filters.price === 'descrescator') {
      return b.price - a.price;
    }
    return 0;
  });

  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Catalog de Mobilier</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Descoperiți colecția noastră variată de piese de mobilier. Utilizați filtrele pentru a găsi exact ceea ce căutați.
        </p>
      </div>

      <div className="my-12 p-6 bg-card rounded-xl border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <h3 className="text-lg font-semibold md:text-center">Filtrează după:</h3>
            <Select onValueChange={handleFilterChange('style')} defaultValue="Toate">
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Stil" />
                </SelectTrigger>
                <SelectContent>
                    {styles.map(style => <SelectItem key={style} value={style}>{style}</SelectItem>)}
                </SelectContent>
            </Select>

            <Select onValueChange={handleFilterChange('color')} defaultValue="Toate">
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Culoare" />
                </SelectTrigger>
                <SelectContent>
                    {colors.map(color => <SelectItem key={color} value={color}>{color}</SelectItem>)}
                </SelectContent>
            </Select>

            <Select onValueChange={handleFilterChange('price')} defaultValue="Toate">
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Preț" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Toate">Preț (Toate)</SelectItem>
                    <SelectItem value="crescator">Preț (Crescător)</SelectItem>
                    <SelectItem value="descrescator">Preț (Descrescător)</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <Card key={item.id} className="group flex flex-col overflow-hidden">
            <div className="relative h-64">
              <Image
                src={item.image}
                alt={item.name}
                layout="fill"
                objectFit="cover"
                data-ai-hint={item.aiHint}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <CardContent className="p-6 flex flex-col flex-grow">
              <div className="flex-grow">
                <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-2 text-muted-foreground">{item.shortDescription}</p>
                <div className="mt-4">
                  <p className="font-semibold text-lg text-primary">{item.price} RON</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium">Materiale: <span className="text-muted-foreground">{item.details.materials.join(', ')}</span></p>
                <p className="text-sm font-medium">Dimensiuni: <span className="text-muted-foreground">{item.details.dimensions}</span></p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
       {filteredItems.length === 0 && (
          <div className="text-center col-span-full py-16">
            <p className="text-xl text-muted-foreground">Nu s-au găsit produse care să corespundă filtrelor selectate.</p>
          </div>
        )}
    </div>
  );
}
