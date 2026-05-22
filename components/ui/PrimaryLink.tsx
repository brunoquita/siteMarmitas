import { MessageCircle } from "lucide-react";
import { PropsWithChildren } from "react";

type PrimaryLinkProps = PropsWithChildren<{
  href: string;
  className?: string;
}>;

export function PrimaryLink({ href, children, className = "" }: PrimaryLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-tomato px-5 py-3 text-sm font-bold text-white shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-ink focus:outline-none focus:ring-4 focus:ring-tomato/25 ${className}`}
    >
      <MessageCircle className="h-5 w-5" />
      {children}
    </a>
  );
}
