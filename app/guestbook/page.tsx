import Guestbook from '@/app/components/common/Guestbook';
import { Container } from '@/components/site/Container';

export default function GuestbookPage() {
  return (
    <Container>
      <Guestbook isEmbedded />
    </Container>
  );
}
