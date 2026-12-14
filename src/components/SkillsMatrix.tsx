import {
  Box,
  Card,
  Heading,
  Inline,
  Stack,
  Tag,
  Text,
  Tiles,
} from 'braid-design-system';
import { SKILL_CATEGORIES } from '../data/cvData';
import { printCard } from '../styles/print.css';

export function SkillsMatrix() {
  return (
    <Box id="skills">
      <Stack space="medium">
        <Stack space="xsmall">
          <Heading level="2">Skills & Tech Stack</Heading>
          <Text tone="secondary">
            End-to-end ownership from design systems and GraphQL BFFs to distributed Go/Scala services and cloud observability.
          </Text>
        </Stack>

        <Tiles space="medium" columns={{ mobile: 1, tablet: 2, desktop: 3 }}>
          {SKILL_CATEGORIES.map((group) => (
            <Box key={group.category} height="full" className={printCard}>
              <Card height="full">
                <Stack space="small">
                  <Heading level="4">{group.category}</Heading>
                  <Inline space="xsmall">
                    {group.skills.map((skill) => (
                      <Tag key={skill}>{skill}</Tag>
                    ))}
                  </Inline>
                </Stack>
              </Card>
            </Box>
          ))}
        </Tiles>
      </Stack>
    </Box>
  );
}
