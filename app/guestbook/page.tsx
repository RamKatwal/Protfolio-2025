import type { Metadata } from "next";
import Guestbook from "@/app/components/common/Guestbook";

export const metadata: Metadata = {
  title: "Guestbook",
  description: "Sign Ram Katwal's guestbook and read messages from visitors.",
  alternates: { canonical: "/guestbook" },
};
export const dynamic = "force-dynamic";

export default function GuestbookPage() {
  return <Guestbook />;
}
