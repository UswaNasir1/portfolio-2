import { footer } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container-site">
        <p className="text-sm text-muted">{footer.text}</p>
      </div>
    </footer>
  );
}
