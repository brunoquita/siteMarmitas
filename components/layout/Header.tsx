import Image from "next/image";
import { Menu, MessageCircle } from "lucide-react";
import { business, navItems, whatsappUrl } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 border-b border-linen bg-cream/92 text-ink backdrop-blur-md">
      <Container className="flex h-24 items-center justify-between">
        <a href="/" className="flex items-center gap-3" aria-label={business.name}>
          <Image
            src="/brand/banner-horizontal.png"
            alt={business.name}
            width={300}
            height={97}
            priority
            className="h-16 w-auto object-contain sm:h-20"
          />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink/72 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-bold text-white transition hover:bg-clay lg:inline-flex"
        >
          <MessageCircle className="h-4 w-4" />
          Montar plano
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ink/20 lg:hidden"
          aria-label="Abrir conversa no WhatsApp"
          title="Menu e WhatsApp"
        >
          <Menu className="h-5 w-5" />
        </a>
      </Container>
    </header>
  );
}
