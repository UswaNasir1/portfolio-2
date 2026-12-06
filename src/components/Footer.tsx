import { footer } from "@/data/content";
import { ScrollLink } from "@/components/ScrollLink";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container-site flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">{footer.text}</p>
        <ScrollLink
          to="top"
          className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back to top
        </ScrollLink>
      </div>
    </footer>
  );
}
