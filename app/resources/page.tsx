import { redirect } from "next/navigation";

const NOTION_RESOURCES_URL =
  "https://beneficial-ricotta-c8e.notion.site/Design-Resources-Database-292b972ca4c24227b5edbd287109add8?pvs=143";

export default function ResourcesPage() {
  redirect(NOTION_RESOURCES_URL);
}
