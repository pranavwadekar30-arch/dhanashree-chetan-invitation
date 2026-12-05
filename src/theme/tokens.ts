export const DESIGN_TOKENS = {
  colors: {
    deepNavy: '#0B2142',
    primaryNavy: '#102D55',
    royalBlue: '#24528A',
    secondaryBlue: '#416A9E',
    softBlue: '#EAF0F8',
    lightBlue: '#D5E1F0',
    white: '#FFFFFF',
  },
  radii: {
    control: 'rounded-[12px]',
    input: 'rounded-[10px]',
    card: 'rounded-[18px]',
    panel: 'rounded-[24px]',
    section: 'rounded-[24px] sm:rounded-[30px] lg:rounded-[34px]',
  },
  containers: {
    pageMaxWidth: 'max-w-[1320px] min-[1600px]:max-w-[1440px]',
    sectionPadX: 'px-3 sm:px-6 md:px-8 lg:px-10',
  },
  shadows: {
    card: 'shadow-[0_14px_34px_-16px_rgba(11,33,66,0.16)]',
    panel: 'shadow-[0_24px_60px_-24px_rgba(11,33,66,0.22)]',
    hero: 'shadow-[0_28px_72px_-24px_rgba(11,33,66,0.34)]',
  },
} as const;
