import Image from "next/image";
import { CalendarDays, Leaf, Snowflake } from "lucide-react";
import { business, whatsappUrl } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { PrimaryLink } from "@/components/ui/PrimaryLink";

const heroHighlights = [
  { label: "Planos semanais e mensais", icon: CalendarDays },
  { label: "Cardápios personalizados", icon: Leaf },
  { label: "Congelados com amor", icon: Snowflake },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(233,220,198,0.85),transparent_34%),linear-gradient(180deg,#faf6f1_0%,#f4eadc_100%)]" />
      <Container className="relative z-10 pb-16 pt-12 sm:pb-20 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div className="animate-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-clay">
              Comida caseira feita para a sua rotina
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-medium leading-[1.04] text-ink sm:text-5xl lg:text-6xl">
              O sabor de comida caseira na sua rotina, todos os dias.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-ink/76 sm:text-lg">
              Marmitas congeladas personalizadas, planos semanais e mensais, e
              cardápios pensados para preferências, rotina e necessidades da casa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={whatsappUrl}>Pedir pelo WhatsApp</PrimaryLink>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center rounded-md border border-ink/25 bg-white/55 px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
              >
                Ver como funciona
              </a>
            </div>
          </div>

          <div className="animate-reveal">
            <Image
              src="/brand/banner-horizontal.png"
              alt={`${business.name}: comida caseira feita para a sua rotina`}
              width={922}
              height={298}
              priority
              className="w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-3 text-sm text-ink sm:grid-cols-3">
          {heroHighlights.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3 rounded-md border border-linen bg-white/75 p-4 text-center shadow-[0_1px_0_rgba(78,90,63,0.12)]"
            >
              <Icon className="h-5 w-5 shrink-0 text-clay" />
              <span className="font-bold uppercase tracking-[0.12em]">{label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
