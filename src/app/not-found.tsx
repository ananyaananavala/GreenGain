import Link from "next/link";
import { Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-100 text-brand-600">
        <Leaf className="h-8 w-8" />
      </div>
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 text-slate-500">
        We couldn&apos;t find that page. Let&apos;s get you back to the good food.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
      >
        Back to GreenGain
      </Link>
    </div>
  );
}
