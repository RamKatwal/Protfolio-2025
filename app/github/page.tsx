import type { Metadata } from 'next';
import { Container } from '@/components/site/Container';
import GitHubContributions from '@/app/components/common/GitHubContributions';

const GITHUB_USERNAME = 'RamKatwal';

export const metadata: Metadata = {
  title: 'GitHub',
  description: 'GitHub contribution activity',
};

export default function GitHubPage() {
  return (
    <Container>
      <GitHubContributions username={GITHUB_USERNAME} isEmbedded />
    </Container>
  );
}
