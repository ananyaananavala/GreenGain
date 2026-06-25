import { Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-100/70 bg-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p className="flex items-center gap-1.5">
          <Leaf className="h-4 w-4 text-brand-600" />
          <span>
            GreenGain &mdash; high-protein vegetarian recipes for busy students.
          </span>
        </p>
        <p>Built with Next.js, Prisma &amp; Postgres.</p>
      </div>
    </footer>
  );
}
