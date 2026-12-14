import { style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

export const monogramBox = style({
  width: '48px',
  height: '48px',
  flexShrink: 0,
});

export const heroBanner = style({
  '@media': {
    print: {
      backgroundColor: `${vars.backgroundColor.surface} !important`,
      color: `${vars.foregroundColor.neutral} !important`,
      paddingTop: '0 !important',
      paddingBottom: `${vars.space.medium} !important`,
    },
  },
});

export const heroAccent = style({
  color: '#60A5FA',
  '@media': {
    print: {
      color: vars.foregroundColor.brandAccent,
    },
  },
});
