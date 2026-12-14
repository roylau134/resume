import { Box, BraidProvider, Divider, PageBlock, Stack } from 'braid-design-system';
import seekJobs from 'braid-design-system/themes/seekJobs';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { SpotlightSection } from './components/SpotlightSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { TimelineSection } from './components/TimelineSection';
import { FooterCta } from './components/FooterCta';

export function App() {
  return (
    <BraidProvider theme={seekJobs}>
      <Box background="body">
        <TopNav />
        <PageBlock width="large">
          <Box paddingY={{ mobile: 'large', desktop: 'xlarge' }}>
            <Stack space={{ mobile: 'xlarge', desktop: 'xxlarge' }}>
              <HeroSection />
              <Divider />
              <SpotlightSection />
              <Divider />
              <SkillsMatrix />
              <Divider />
              <TimelineSection />
              <FooterCta />
            </Stack>
          </Box>
        </PageBlock>
      </Box>
    </BraidProvider>
  );
}

export default App;
