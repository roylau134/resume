import { style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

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
