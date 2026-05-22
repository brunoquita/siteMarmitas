import Image from "next/image";
import { Instagram, MessageCircle } from "lucide-react";
import { business, navItems, whatsappUrl } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-ink py-12 text-white">
      <Container className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/banner-horizontal.png"
            alt={business.name}
            width={220}
            height={72}
            className="h-16 w-auto rounded-sm bg-cream object-contain px-4 py-2"
          />
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Marmitas congeladas personalizadas para quem quer praticidade sem abrir mão
            do sabor de comida caseira.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Navegação
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Contato
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <a href={whatsappUrl} className="inline-flex items-center gap-2 hover:text-white">
              <MessageCircle className="h-4 w-4" />
              WhatsApp {business.displayPhone}
            </a>
            <span className="inline-flex items-center gap-2">
              <Instagram className="h-4 w-4" />
              {business.instagram}
            </span>
            <span>{business.city}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
