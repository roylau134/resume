import {
  Actions,
  Box,
  ButtonLink,
  Card,
  Heading,
  Stack,
  Text,
} from 'braid-design-system';
import { PROFILE } from '../data/cvData';
import { noPrint } from '../styles/print.css';

const FooterCta = () => (
    <Box component="footer" className={noPrint}>
      <Card>
        <Box paddingY="medium">
          <Stack space="medium" align="center">
            <Heading level="2" align="center">
              Let&apos;s Build Something Reliable
            </Heading>

            <Actions>
              <ButtonLink
                href={PROFILE.links.github}
                variant="solid"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </ButtonLink>
              <ButtonLink href={PROFILE.links.linkedin} variant="soft">
                LinkedIn
              </ButtonLink>
              <ButtonLink href={PROFILE.links.email} variant="ghost">
                Email
              </ButtonLink>
            </Actions>

            <Text size="xsmall" tone="secondary" align="center">
              Built with Braid Design System, React, TypeScript &amp; Vite · Hosted on GitHub Pages
            </Text>
          </Stack>
        </Box>
      </Card>
  </Box>
);

export default FooterCta;
