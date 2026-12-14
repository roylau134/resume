import {
  Box,
  Button,
  Heading,
  Inline,
  PageBlock,
  Stack,
  Text,
  TextLink,
} from 'braid-design-system';
import { PROFILE } from '../data/cvData';
import { stickyHeader } from '../styles/print.css';

const NAV_LINKS = [
  { label: 'Spotlight', href: '#spotlight' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
];

const TopNav = () => (
    <Box
      component="header"
      background="surface"
      paddingY="small"
      className={stickyHeader}
    >
      <PageBlock width="large">
        <Box
          display="flex"
          alignItems="center"
          justifyContent="spaceBetween"
          gap="medium"
        >
          <Stack space="xxsmall">
            <Heading level="4">{PROFILE.name}</Heading>
            <Text size="small" tone="secondary">
              {PROFILE.navSubtitle}
            </Text>
          </Stack>

          <Box display={{ mobile: 'none', tablet: 'block' }}>
            <Inline space="medium" align="center">
              {NAV_LINKS.map((item) => (
                <Text size="small" weight="medium" key={item.href}>
                  <TextLink href={item.href}>{item.label}</TextLink>
                </Text>
              ))}
            </Inline>
          </Box>

          <Button
            variant="soft"
            size="small"
            onClick={() => window.print()}
          >
            Print Friendly
          </Button>
        </Box>
      </PageBlock>
  </Box>
);

export default TopNav;
