'use client';

import { SVGProps } from 'react';
import { ImagePlaceholder } from './placeholder-images';
import { BonfireIcon } from '@/components/icons/bonfire-icon';
import { SunIcon } from '@/components/icons/sun-icon';
import { KiteIcon } from '@/components/icons/kite-icon';
import { PongalPotIcon } from '@/components/icons/pongal-pot-icon';
import { UttarayanKiteAnimation } from '@/components/uttarayan-kite-animation';

export interface Festival {
  name: string;
  description: string;
  iconName: string;
  imageId: string;
  details: string;
  specialComponentName?: string;
  cardClassName?: string;
}

export interface MappedFestival extends Omit<Festival, 'iconName' | 'specialComponentName' | 'imageId'> {
  Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  image: ImagePlaceholder;
  SpecialComponent?: () => JSX.Element | null;
}

export const festivalsData: Festival[] = [
  {
    name: 'Lohri',
    description: 'A festival of warmth, celebrating the end of winter with bonfires, songs, and dance.',
    iconName: 'BonfireIcon',
    imageId: 'lohri-bonfire',
    details: `Lohri is a midwinter folk and harvest festival that marks the passing of the winter solstice and the end of winter. It is a traditional welcome of longer days and the sun's journey to the Northern Hemisphere. It is observed on the night before Maghi, which commonly falls on 13 January every year. It is celebrated primarily in the Punjab region of India and Pakistan and also other regions of northern India. The ancient significance of the festival is it being a winter crop season celebration. A popular folklore in the Punjab region links Lohri to the tale of Dulla Bhatti. The central theme of many Lohri songs is the legend of Dulla Bhatti (Rai Abdullah Bhatti) who lived in Punjab during the reign of Mughal Emperor Akbar. He was regarded as a hero in Punjab, for rescuing girls from being forcibly taken to be sold in slave markets.`,
  },
  {
    name: 'Makar Sankranti',
    description: 'Dedicated to the Sun God, celebrated with sesame sweets and new beginnings.',
    iconName: 'SunIcon',
    imageId: 'sankranti-sweets',
    details: `Makara Sankrānti, also referred to as Uttarāyana, Makara, or simply Sankrānti, is a Hindu observance and a mid-winter harvest festival. It marks the transition of the sun from the zodiac of Sagittarius (dhanu) to Capricorn (makara). As this transition coincides with the sun's movement from south to north, the festival is dedicated to the solar deity, Surya, and is observed to mark a new beginning. It is observed with social festivities such as colourful decorations, children going house to house singing and asking for treats, melas (fairs), dances, kite flying, bonfires, and feasts.`,
  },
  {
    name: 'Uttarayan',
    description: 'The sky fills with colorful kites, symbolizing spirits reaching for the heavens.',
    iconName: 'KiteIcon',
    imageId: 'uttarayan-kites',
    specialComponentName: 'UttarayanKiteAnimation',
    details: `The term Uttarāyaṇa is derived from two different Sanskrit words – "uttaram" (North) and "ayanam" (movement) – thus indicating the northward movement of the Sun. This festival is celebrated on the 14th or 15 January but due to axial precession of the Earth it will continue to shift away from the actual season. The Earth revolves around Sun with a tilt of 23.44 degrees. Because of this tilt, the Sun appears to travel north and south of the equator. This motion of the Sun transitioning from south to north is called Uttarayana. The festival is famously celebrated with kite flying.`,
  },
  {
    name: 'Pongal',
    description: 'A harvest festival of gratitude, marked by the cooking of the new rice.',
    iconName: 'PongalPotIcon',
    imageId: 'pongal-harvest',
    details: `Pongal is a multi-day Hindu harvest festival celebrated by Tamils. The festival is celebrated over three or four consecutive days, beginning on the last day of the Tamil calendar month of Margazhi. Thai Pongal is observed on the first day of the Tamil calendar month of Thai and usually falls on 14 or 15 January in the Gregorian calendar. According to tradition, the festival marks the end of winter solstice, and the start of the Sun's six-month-long journey northwards called Uttarayana when the Sun enters Capricorn. It is dedicated to the solar deity Surya. The festival is named after the ceremonial "Pongal", which means "boiling over" or "overflow" in Tamil language and refers to the traditional dish prepared by boiling rice with milk and jaggery.`,
  },
];

export const festivalComponents: { [key: string]: ((props: SVGProps<SVGSVGElement>) => JSX.Element) | (() => JSX.Element | null) } = {
    BonfireIcon,
    SunIcon,
    KiteIcon,
    PongalPotIcon,
    UttarayanKiteAnimation,
};
