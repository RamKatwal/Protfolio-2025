import type { Metadata } from "next";
import Guestbook from "@/app/components/common/Guestbook";

export const metadata: Metadata = { title: "Guestbook" };
export const dynamic = "force-dynamic";

export default function GuestbookPage() {
  return <Guestbook />;
}
