import { CommandPalette, type CommandGroup } from "@flanksource/clicky-ui/components";
import { topics } from "./siteTopics";
import { navigate } from "./siteNavigation";

const groups: CommandGroup[] = topics.map(({ name, key, links }) => ({
  id: "search-" + key,
  heading: name,
  limit: 10,
  items: links.map(({ title, href }, index) => ({
    id: key + "-" + index,
    label: title,
    onSelect: () => navigate(href),
  })),
}));

export default function SiteSearch({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  return (
    <CommandPalette open onOpenChange={onOpenChange} hotkey={null}
      groups={groups} ariaLabel="Search documentation"
      placeholder="Search docs, concepts and functions…"
      footer="↑ ↓ Navigate · Enter Open · Esc Close" />
  );
}
