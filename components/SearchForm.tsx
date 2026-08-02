import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const contentTypes = [
  { value: "", label: "All content" },
  { value: "report", label: "Reports" },
  { value: "blog", label: "Insights" },
  { value: "press_release", label: "Press releases" },
];

export function SearchForm({ query, type }: { query: string; type: string }) {
  return (
    <form className="search-form" action="/search">
      <label className="sr-only" htmlFor="q">Search research</label>
      <Input
        id="q"
        name="q"
        defaultValue={query}
        placeholder="Try “medical devices” or “renewable energy”"
        minLength={2}
        required
      />
      <Select name="type" defaultValue={type} aria-label="Content type" options={contentTypes} />
      <button type="submit">Search</button>
    </form>
  );
}
