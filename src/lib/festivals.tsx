'use client';

import { SVGProps } from 'react';
import { PlaceHolderImages, ImagePlaceholder } from './placeholder-images';
import { BonfireIcon } from '@/components/icons/bonfire-icon';
import { SunIcon } from '@/components/icons/sun-icon';
import { KiteIcon } from '@/components/icons/kite-icon';
import { PongalPotIcon } from '@/components/icons/pongal-pot-icon';
import { LohriAiAssistant } from '@/components/lohri-ai-assistant';
import { UttarayanKiteAnimation } from '@/components/uttarayan-kite-animation';

export interface Festival {
  name: string;
  description: string;
  Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  image: ImagePlaceholder;
  SpecialComponent?: () => JSX.Element | null;
  cardClassName?: string;
}

export const festivals: Festival[] = [
  {
    name: 'Lohri',
    description: 'A festival of warmth, celebrating the end of winter with bonfires, songs, and dance.',
    Icon: BonfireIcon,
    image: PlaceHolderImages.find(img => img.id === 'lohri-bonfire')!,
    SpecialComponent: () => <div className="absolute bottom-28 left-6 right-6"><LohriAiAssistant /></div>,
  },
  {
    name: 'Makar Sankranti',
    description: 'Dedicated to the Sun God, celebrated with sesame sweets and new beginnings.',
    Icon: SunIcon,
    image: PlaceHolderImages.find(img => img.id === 'sankranti-sweets')!,
  },
  {
    name: 'Uttarayan',
    description: 'The sky fills with colorful kites, symbolizing spirits reaching for the heavens.',
    Icon: KiteIcon,
    image: PlaceHolderImages.find(img => img.id === 'uttarayan-kites')!,
    SpecialComponent: UttarayanKiteAnimation,
  },
  {
    name: 'Pongal',
    description: 'A harvest festival of gratitude, marked by the cooking of the new rice in a clay pot.',
    Icon: PongalPotIcon,
    image: PlaceHolderImages.find(img => img.id === 'pongal-harvest')!,
  },
];
