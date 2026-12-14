import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

globalStyle('html', {
  scrollBehavior: 'smooth',
  '@media': {
    print: {
      backgroundColor: vars.backgroundColor.surface,
    },
  },
});

globalStyle('body', {
  '@media': {
    print: {
      backgroundColor: vars.backgroundColor.surface,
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
