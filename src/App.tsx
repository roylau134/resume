import { Box, BraidProvider, Divider, PageBlock, Stack } from 'braid-design-system';
import seekJobs from 'braid-design-system/themes/seekJobs';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { SpotlightSection } from './components/SpotlightSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { TimelineSection } from './components/TimelineSection';
import { FooterCta } from './components/FooterCta';

import { heroBanner } from './styles/print.css';

export function App() {
  return (
    <BraidProvider theme={seekJobs}>
      <Box background="body">
        <TopNav />
        <Box
          background="brand"
          paddingY={{ mobile: 'xlarge', desktop: 'xxlarge' }}
          className={heroBanner}
        >
          <PageBlock width="large">
            <HeroSection />
          </PageBlock>
        </Box>
        <PageBlock width="large">
          <Box paddingY={{ mobile: 'large', desktop: 'xlarge' }}>
            <Stack space={{ mobile: 'xlarge', desktop: 'xxlarge' }}>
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
