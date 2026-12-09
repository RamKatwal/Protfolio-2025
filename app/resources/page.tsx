import { Container } from "@/components/site/Container";

const NOTION_RESOURCES_URL =
  "https://beneficial-ricotta-c8e.notion.site/Design-Resources-Database-292b972ca4c24227b5edbd287109add8?pvs=143";

export default function ResourcesPage() {
  return (
    <Container className="lg:max-w-5xl">
      <div className="h-[75vh] overflow-hidden rounded-sm border border-separator">
        <iframe
          src={NOTION_RESOURCES_URL}
          title="Design Resources Database"
          className="h-full w-full border-0"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </Container>
  );
}
