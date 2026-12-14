import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

globalStyle('html', {
  scrollBehavior: 'smooth',
  '@media': {
    print: {
      backgroundColor: '#ffffff',
    },
  },
});

globalStyle('body', {
  '@media': {
    print: {
      backgroundColor: '#ffffff',
    },
  },
});

export const stickyHeader = style({
  position: 'sticky',
  top: 0,
  zIndex: 10,
  borderBottom: `1px solid ${vars.borderColor.neutralLight}`,
  '@media': {
    print: {
      display: 'none',
    },
  },
});

export const noPrint = style({
  '@media': {
    print: {
      display: 'none',
    },
  },
});

export const printCard = style({
  '@media': {
    print: {
      breakInside: 'avoid',
      pageBreakInside: 'avoid',
    },
  },
});

export const monogramBox = style({
  width: '48px',
  height: '48px',
  flexShrink: 0,
});

export const heroBanner = style({
  '@media': {
    print: {
      backgroundColor: '#ffffff !important',
      color: '#1c1c1c !important',
      paddingTop: '0 !important',
      paddingBottom: '16px !important',
    },
  },
});

export const heroAccent = style({
  color: '#60A5FA',
  '@media': {
    print: {
      color: '#0D3880',
    },
  },
});
