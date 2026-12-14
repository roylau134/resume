import {
  Actions,
  Badge,
  Box,
  ButtonLink,
  Card,
  Column,
  Columns,
  Divider,
  Heading,
  Inline,
  Stack,
  Tag,
  Text,
} from 'braid-design-system';
import { PROFILE } from '../data/cvData';
import { heroAccent, monogramBox, noPrint, printCard } from '../styles/print.css';

const HeroSection = () => (
    <Columns space={{ mobile: 'large', desktop: 'xlarge' }} collapseBelow="desktop" alignY="center">
      <Column width="3/5">
        <Stack space="medium">
          <Box>
            <Badge tone="positive">{PROFILE.statusBadge}</Badge>
          </Box>

          <Heading level="1">
            Full-Stack Craft Meets{' '}
            <Box component="span" className={heroAccent}>
              AI &amp; Personalisation Scale
            </Box>
          </Heading>

          <Text size="large">
            {PROFILE.summary}
          </Text>

          <Box className={noPrint} paddingTop="xsmall">
            <Actions>
              <ButtonLink href="#experience" variant="solid">
                Read Career History
              </ButtonLink>
              <ButtonLink
                href={PROFILE.links.github}
                variant="soft"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile
              </ButtonLink>
            </Actions>
          </Box>
        </Stack>
      </Column>

      <Column width="2/5">
        <Box className={printCard}>
          <Card>
            <Stack space="medium">
              <Inline space="small" alignY="center">
                <Box
                  background="brand"
                  borderRadius="large"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  className={monogramBox}
                >
                  <Text size="large" weight="strong">
                    {PROFILE.initials}
                  </Text>
                </Box>
                <Stack space="xxsmall">
                  <Heading level="3">{PROFILE.name}</Heading>
                  <Text size="small" tone="secondary">
                    {PROFILE.cardSubtitle}
                  </Text>
                </Stack>
              </Inline>

              <Divider />

              <Stack space="small">
                {PROFILE.metadata.map((item) => (
                  <Box key={item.label}>
                    <Stack space="xxsmall">
                      <Text size="xsmall" tone="secondary" weight="medium">
                        {item.label}
                      </Text>
                      <Text size="small" weight="medium">
                        {item.value}
                      </Text>
                    </Stack>
                  </Box>
                ))}
              </Stack>

              <Divider />

              <Stack space="xsmall">
                <Text size="xsmall" tone="secondary" weight="medium">
                  Core Focus Areas
                </Text>
                <Inline space="xsmall">
                  {PROFILE.coreFocusAreas.map((area) => (
                    <Tag key={area}>{area}</Tag>
                  ))}
                </Inline>
              </Stack>
            </Stack>
          </Card>
        </Box>
      </Column>
  </Columns>
);

export default HeroSection;
