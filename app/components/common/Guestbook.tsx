import { supabase } from "@/lib/supabase";
import { Section } from "@/components/site/Section";
import { GuestbookForm } from "@/app/guestbook/GuestbookForm";
import { formatDate } from "@/lib/format";

type Entry = { id: string; name: string; message: string; created_at: string };

async function getEntries(): Promise<Entry[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("guestbook")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    console.error("Guestbook fetch failed:", error);
    return null;
  }
  return data as Entry[];
}

export default async function Guestbook() {
  if (!supabase) {
    return (
      <Section title="Guestbook" id="guestbook">
        <p className="text-muted-foreground">Guestbook is offline.</p>
      </Section>
    );
  }

  const entries = await getEntries();

  return (
    <>
      <Section title="Sign the guestbook" id="sign">
        <GuestbookForm />
      </Section>
      <Section title="Entries" id="entries">
        {entries === null ? (
          <p className="text-muted-foreground">Couldn&apos;t load entries right now.</p>
        ) : entries.length === 0 ? (
          <p className="text-muted-foreground">No entries yet. Be the first.</p>
        ) : (
          <ul>
            {entries.map((e) => (
              <li key={e.id} className="grid gap-x-4 not-first:mt-5 sm:grid-cols-[1fr_max-content]">
                <div>
                  <p>{e.name}</p>
                  <p className="text-pretty break-words text-muted-foreground">↳ {e.message}</p>
                </div>
                <time dateTime={e.created_at} className="text-muted-foreground">
                  {formatDate(e.created_at)}
                </time>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
