import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ crumb }: { crumb: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="inline-flex items-center gap-2 rounded-full glass-dark px-5 py-2.5 text-[0.78rem] font-semibold tracking-wide text-cream-200/80"
    >
      <Link to="/" className="transition-colors hover:text-caramel-300">
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-cream-200/40" />
      <span aria-current="page" className="text-caramel-300">
        {crumb}
      </span>
    </nav>
  );
}