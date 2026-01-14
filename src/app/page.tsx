'use client';

import { useState } from 'react';
import { FestivalCard } from '@/components/festival-card';
import { festivalsData, festivalComponents } from '@/lib/festivals';
import type { Festival, MappedFestival } from '@/lib/festivals';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FestivalDetailDialog } from '@/components/festival-detail-dialog';
import { SVGProps } from 'react';

export default function Home() {
    const [selectedFestival, setSelectedFestival] = useState<MappedFestival | null>(null);

    const festivals: MappedFestival[] = festivalsData.map(data => {
        const Icon = festivalComponents[data.iconName] as (props: SVGProps<SVGSVGElement>) => JSX.Element;
        const SpecialComponent = data.specialComponentName ? festivalComponents[data.specialComponentName] as () => JSX.Element | null : undefined;
        const image = PlaceHolderImages.find(img => img.id === data.imageId)!;

        return {
            ...data,
            Icon,
            image,
            SpecialComponent,
        };
    });

    const handleFestivalClick = (festival: MappedFestival) => {
        setSelectedFestival(festival);
    };

    const handleCloseDialog = () => {
        setSelectedFestival(null);
    };

  return (
    <>
      <section className="relative flex h-[calc(100vh-80px)] w-full flex-col items-center justify-center overflow-hidden text-center">
        <div className="container z-10">
          <h1 className="font-headline text-5xl font-bold tracking-tight text-primary md:text-7xl lg:text-8xl" style={{ animation: 'fade-in-up 1s ease-out forwards' }}>
            Vivid Harvest
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-foreground/80 md:text-xl" style={{ animation: 'fade-in-up 1.2s ease-out forwards' }}>
            One Season, Many Names. A vibrant celebration of India's rich harvest traditions.
          </p>
        </div>
      </section>

      <section id="festivals" className="w-full py-16 md:py-24 lg:py-32">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Unity in Diversity</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-foreground/70">
              Explore the unique customs and shared spirit of India's winter harvest festivals.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {festivals.map((festival, index: number) => (
              <div key={festival.name} style={{ animation: `fade-in-up ${1.5 + index * 0.2}s ease-out forwards`, opacity: 0 }}>
                <FestivalCard festival={festival} onClick={() => handleFestivalClick(festival)} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {selectedFestival && (
        <FestivalDetailDialog
          festival={selectedFestival}
          isOpen={!!selectedFestival}
          onClose={handleCloseDialog}
        />
      )}
    </>
  );
}
