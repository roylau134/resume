import {
  Badge,
  Box,
  Card,
  Column,
  Columns,
  Heading,
  Inline,
  List,
  Stack,
  Strong,
  Text,
} from 'braid-design-system';
import {
  EDUCATION_AND_LANGUAGES,
  LEADERSHIP,
  PRINCIPLES,
  TIMELINE,
} from '../data/cvData';
import { printCard } from '../styles/print.css';

const TimelineSection = () => (
    <Columns space={{ mobile: 'large', desktop: 'xlarge' }} collapseBelow="desktop">
      <Column width="2/3">
        <Stack space="medium">
          <Stack space="xsmall">
            <Heading level="2" id="experience">
              Professional Experience
            </Heading>
              <Text tone="secondary">
                SEEK / APAC Job Marketplace — progressive scope from foundational web services to AI platform & personalisation scale.
              </Text>
            </Stack>

            <Stack space="medium">
              {TIMELINE.map((role) => (
                <Box key={role.title} className={printCard}>
                  <Card>
                    <Stack space="small">
                      <Inline space="small" alignY="center">
                        {role.badge ? (
                          <Badge tone={role.badgeTone ?? 'info'}>
                            {role.badge}
                          </Badge>
                        ) : null}
                        <Text size="small" tone="secondary" weight="medium">
                          {role.period}
                        </Text>
                      </Inline>

                      <Heading level="4">{role.title}</Heading>

                      <Text size="small" tone="secondary">
                        {role.summary}
                      </Text>
                    </Stack>
                  </Card>
                </Box>
              ))}
            </Stack>
          </Stack>
        </Column>

        <Column width="1/3">
          <Stack space="medium">
            <Box className={printCard}>
              <Card>
                <Stack space="small">
                  <Heading level="4">Engineering Principles</Heading>
                    <List space="small" size="small" tone="secondary">
                      {PRINCIPLES.map((item) => (
                        <Text key={item}>{item}</Text>
                      ))}
                    </List>
                  </Stack>
                </Card>
              </Box>

              <Box className={printCard}>
                <Card>
                  <Stack space="small">
                    <Heading level="4" id="leadership">
                      Leadership &amp; Community
                    </Heading>
                    <List space="small" size="small" tone="secondary">
                      {LEADERSHIP.map((item) => (
                        <Text key={item}>{item}</Text>
                      ))}
                    </List>
                  </Stack>
                </Card>
              </Box>

              <Box className={printCard}>
                <Card>
                  <Stack space="small">
                    <Heading level="4">Education & Languages</Heading>
                    <Stack space="xsmall">
                      {EDUCATION_AND_LANGUAGES.map((item) => (
                        <Box key={item.label}>
                          <Text size="small" tone="secondary">
                            <Strong>{item.label}:</Strong> {item.value}
                          </Text>
                        </Box>
                      ))}
                    </Stack>
                  </Stack>
                </Card>
            </Box>
          </Stack>
        </Column>
  </Columns>
);

export default TimelineSection;
