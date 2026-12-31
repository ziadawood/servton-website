import { useWindowDimensions } from 'react-native';

export const colors = {
  petrolDeep: '#042530',
  petrolDark: '#02151C',
  petrol: '#073B4C',
  petrolMid: '#0C4F66',
  coralBrand: '#F24E29',
  coralCta: '#D93815',
  coralTextLight: '#B82D0E',
  coralTextDark: '#FF8A6B',
  coralSoftBg: '#FFF1ED',
  inkPrimary: '#042530',
  inkBody: '#1F3B47',
  inkMuted: '#41565D',
  mistBg: '#F4F8F9',
  border: '#D4E3E8',
  white: '#FFFFFF',
  success: '#047857',
  successSoft: '#ECFDF5',
  warning: '#B45309',
  warningSoft: '#FFFBEB',
  info: '#0C5E78',
  infoSoft: '#E8F2F5',
} as const;

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLargeTablet = width >= 1024;
  const isLandscape = width > height;

  return {
    width,
    height,
    isTablet,
    isLargeTablet,
    isLandscape,
    horizontalPadding: isTablet ? 28 : 16,
    maxContentWidth: isLargeTablet ? 1120 : 900,
  };
}
