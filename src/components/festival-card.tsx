'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Festival } from '@/lib/festivals';

interface FestivalCardProps {
  festival: Festival;
  onClick: () => void;
}

export function FestivalCard({ festival, onClick }: FestivalCardProps) {
  const { name, description, Icon, image, SpecialComponent, cardClassName } = festival;

  return (
    <Card 
      onClick={onClick}
      className={cn(
      "group relative h-[500px] w-full overflow-hidden rounded-xl border-2 border-transparent transition-all duration-300 ease-in-out hover:border-primary hover:shadow-2xl hover:-translate-y-2 cursor-pointer",
      cardClassName
    )}>
      <Image
        src={image.imageUrl}
        alt={image.description}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-110"
        data-ai-hint={image.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      {SpecialComponent && <SpecialComponent />}

      <div className="relative flex h-full flex-col justify-end p-6 text-white">
        <CardHeader className="p-0">
          <div className="flex items-center gap-4">
            <div className={cn("w-12 h-12 text-primary", name === "Lohri" && "animate-glow")}>
              <Icon className="h-full w-full" />
            </div>
            <CardTitle className="font-headline text-3xl">{name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0 pt-4">
          <p className="font-body text-base text-white/90">{description}</p>
        </CardContent>
      </div>
    </Card>
  );
}
