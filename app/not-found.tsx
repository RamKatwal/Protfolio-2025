import type { Metadata } from "next";

export const metadata: Metadata = { title: "Not found" };

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mt-40 px-4">
      <div className="mx-auto max-w-prose">
        <h2>404</h2>
        <p className="text-muted-foreground">This page doesn&apos;t exist.</p>
        <Link href="/" className="mt-10 inline-flex text-muted-foreground hover:text-foreground">
          ← Back home
        </Link>
      </div>
    </div>
  );
}
