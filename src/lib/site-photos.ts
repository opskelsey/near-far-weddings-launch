import celebrationHero from '@/assets/celebration-hero.jpg';
import celebrationHero480 from '@/assets/responsive/celebration-hero-480.jpg';
import celebrationHero800 from '@/assets/responsive/celebration-hero-800.jpg';
import floralDetail from '@/assets/floral-detail.jpg';
import floralDetail480 from '@/assets/responsive/floral-detail-480.jpg';
import floralDetail800 from '@/assets/responsive/floral-detail-800.jpg';
import celebratingTogether from '@/assets/celebrating-together.jpg';
import celebratingTogether480 from '@/assets/responsive/celebrating-together-480.jpg';
import celebratingTogether800 from '@/assets/responsive/celebrating-together-800.jpg';
import celebratingTogether1280 from '@/assets/responsive/celebrating-together-1280.jpg';
import tablescape from '@/assets/tablescape.jpg';
import tablescape480 from '@/assets/responsive/tablescape-480.jpg';
import tablescape800 from '@/assets/responsive/tablescape-800.jpg';
import windowFlowers from '@/assets/window-flowers.jpg';
import windowFlowers480 from '@/assets/responsive/window-flowers-480.jpg';
import windowFlowers800 from '@/assets/responsive/window-flowers-800.jpg';
import kelsey from '@/assets/kelsey-marshall.jpg';
import kelsey480 from '@/assets/responsive/kelsey-marshall-480.jpg';
import kelsey800 from '@/assets/responsive/kelsey-marshall-800.jpg';
import bridesmaids from '@/assets/bridesmaids-getting-ready.jpg';
import bridesmaids480 from '@/assets/responsive/bridesmaids-getting-ready-480.jpg';
import bridesmaids800 from '@/assets/responsive/bridesmaids-getting-ready-800.jpg';
import bridesmaids1280 from '@/assets/responsive/bridesmaids-getting-ready-1280.jpg';
import fireplaceFlowers from '@/assets/fireplace-flowers.jpg';
import fireplaceFlowers480 from '@/assets/responsive/fireplace-flowers-480.jpg';
import fireplaceFlowers800 from '@/assets/responsive/fireplace-flowers-800.jpg';
import fireplaceFlowers1280 from '@/assets/responsive/fireplace-flowers-1280.jpg';
import receptionTable from '@/assets/reception-table-candles.jpg';
import receptionTable480 from '@/assets/responsive/reception-table-candles-480.jpg';
import receptionTable800 from '@/assets/responsive/reception-table-candles-800.jpg';
import receptionTable1280 from '@/assets/responsive/reception-table-candles-1280.jpg';
import auditorium from '@/assets/staff_meeting-2.jpg';
import auditorium480 from '@/assets/responsive/staff_meeting-2-480.jpg';
import auditorium800 from '@/assets/responsive/staff_meeting-2-800.jpg';
import auditorium1280 from '@/assets/responsive/staff_meeting-2-1280.jpg';
import roseDetail from '@/assets/rose-detail.jpg';
import roseDetail480 from '@/assets/responsive/rose-detail-480.jpg';
import roseDetail800 from '@/assets/responsive/rose-detail-800.jpg';
import roseDetail1280 from '@/assets/responsive/rose-detail-1280.jpg';
import receptionFlowers from '@/assets/reception-flowers.jpg';
import receptionFlowers480 from '@/assets/responsive/reception-flowers-480.jpg';
import receptionFlowers800 from '@/assets/responsive/reception-flowers-800.jpg';
import receptionFlowers1280 from '@/assets/responsive/reception-flowers-1280.jpg';
import bridalShoes from '@/assets/bridal-shoes.jpg';
import bridalShoes480 from '@/assets/responsive/bridal-shoes-480.jpg';
import bridalShoes800 from '@/assets/responsive/bridal-shoes-800.jpg';
import cardsSuitcase from '@/assets/cards-suitcase.jpg';
import cardsSuitcase480 from '@/assets/responsive/cards-suitcase-480.jpg';
import cardsSuitcase800 from '@/assets/responsive/cards-suitcase-800.jpg';

export type SitePhoto = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

function responsive(src: string, small: string, medium: string, width: number, height: number, large?: string): SitePhoto {
  const sources = [`${small} 480w`, `${medium} 800w`];
  if (large) sources.push(`${large} 1280w`);
  sources.push(`${src} ${width}w`);
  return { src, srcSet: sources.join(', '), width, height };
}

export const sitePhotos = {
  ceremonyKiss: responsive(celebrationHero, celebrationHero480, celebrationHero800, 1280, 1920),
  floralDetail: responsive(floralDetail, floralDetail480, floralDetail800, 1280, 1920),
  celebratingTogether: responsive(celebratingTogether, celebratingTogether480, celebratingTogether800, 1920, 1280, celebratingTogether1280),
  tablescape: responsive(tablescape, tablescape480, tablescape800, 1280, 1920),
  windowFlowers: responsive(windowFlowers, windowFlowers480, windowFlowers800, 1280, 1920),
  kelsey: responsive(kelsey, kelsey480, kelsey800, 890, 1334),
  bridesmaids: responsive(bridesmaids, bridesmaids480, bridesmaids800, 1920, 1378, bridesmaids1280),
  fireplaceFlowers: responsive(fireplaceFlowers, fireplaceFlowers480, fireplaceFlowers800, 1330, 1920, fireplaceFlowers1280),
  receptionTable: responsive(receptionTable, receptionTable480, receptionTable800, 1920, 1280, receptionTable1280),
  auditorium: responsive(auditorium, auditorium480, auditorium800, 1920, 1280, auditorium1280),
  roseDetail: responsive(roseDetail, roseDetail480, roseDetail800, 1440, 1920, roseDetail1280),
  receptionFlowers: responsive(receptionFlowers, receptionFlowers480, receptionFlowers800, 1920, 1280, receptionFlowers1280),
  bridalShoes: responsive(bridalShoes, bridalShoes480, bridalShoes800, 1280, 1920),
  cardsSuitcase: responsive(cardsSuitcase, cardsSuitcase480, cardsSuitcase800, 1280, 1920),
};
