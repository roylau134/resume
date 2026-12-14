import {
  Badge,
  Box,
  Card,
  Heading,
  Inline,
  Stack,
  Text,
  Tiles,
} from 'braid-design-system';
import { SPOTLIGHTS } from '../data/cvData';
import { printCard } from '../styles/print.css';

export function SpotlightSection() {
  return (
    <Box id="spotlight">
      <Stack space="medium">
        <Stack space="xsmall">
          <Heading level="2">Engineering Spotlight</Heading>
          <Text tone="secondary">
            Flagship outcomes across AI safety, experimentation accuracy, and APAC platform scale.
          </Text>
        </Stack>

        <Tiles space="medium" columns={{ mobile: 1, desktop: 3 }}>
          {SPOTLIGHTS.map((item) => (
            <Box key={item.title} height="full" className={printCard}>
              <Card height="full">
                <Stack space="small">
                  <Inline space="small" alignY="center">
                    <Badge tone={item.tone}>{item.badge}</Badge>
                    <Text size="xsmall" tone="secondary">
                      {item.period}
                    </Text>
                  </Inline>

                  <Heading level="4">{item.title}</Heading>

                  <Text size="small" tone="secondary">
                    {item.description}
                  </Text>
                </Stack>
              </Card>
            </Box>
          ))}
        </Tiles>
      </Stack>
    </Box>
  );
}
