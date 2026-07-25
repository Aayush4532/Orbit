export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-6 text-sm text-muted-foreground sm:px-8">
        © {new Date().getFullYear()} Orbit
      </div>
    </footer>
  );
}
