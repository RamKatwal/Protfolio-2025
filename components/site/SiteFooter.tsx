import site from "@/data/site.json";
import { version } from "@/package.json";
import { ModeToggle } from "@/components/mode-toggle";
import { ExternalLink } from "./ExternalLink";
import { NepalFlag } from "./NepalFlag";

const REPO = "https://github.com/RamKatwal/Protfolio-2025";

// Evaluated at build time for static pages, so this is the build date.
const lastModified = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
}).format(new Date());

export function SiteFooter() {
  const sha = process.env.VERCEL_GIT_COMMIT_SHA;
  // TODO(ram): set a real email in data/site.json; the row stays hidden until then.
  const hasEmail = site.email && !site.email.startsWith("TODO");

  return (
    <footer className="mt-20 border-t border-separator px-4 pt-20 lg:px-20">
      <div className="mx-auto grid max-w-prose grid-cols-1 items-start gap-y-10 lg:max-w-none lg:grid-cols-[1fr_65ch_1fr]">
        <h2>Connect</h2>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-5 gap-y-1">
          {site.socials.map((s) => (
            <div key={s.label} className="contents">
              <dt className="text-muted-foreground">{s.label}</dt>
              <dd>
                <ExternalLink href={s.href} className="inline-block py-0.5">{s.handle}</ExternalLink>
              </dd>
            </div>
          ))}
          {hasEmail && (
            <div className="contents">
              <dt className="text-muted-foreground">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
          )}
        </dl>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-5 gap-y-1 lg:justify-end lg:text-right">
          <dt className="text-muted-foreground">Version</dt>
          <dd>{version}</dd>
          <dt className="text-muted-foreground">Last modified</dt>
          <dd>
            <time>{lastModified}</time>
          </dd>
          {sha && (
            <>
              <dt className="text-muted-foreground">Commit</dt>
              <dd>
                <ExternalLink href={`${REPO}/commit/${sha}`}>{sha.slice(0, 7)}</ExternalLink>
              </dd>
            </>
          )}
          <dt className="text-muted-foreground">Theme</dt>
          <dd>
            <ModeToggle />
          </dd>
        </dl>
        <div className="lg:col-start-2">
          <NepalFlag className="w-6" />
        </div>
      </div>
    </footer>
  );
}
