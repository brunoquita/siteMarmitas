import { howItWorks } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-cream py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Como funciona"
          title="Da conversa inicial ao freezer abastecido, sem complicar sua semana."
          description="A experiência foi pensada para quem precisa de comida boa, pronta e personalizada, mas não quer viver preso a um cardápio genérico."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {howItWorks.map((item, index) => (
            <article
              key={item.title}
              className="animate-reveal rounded-md border border-ink/10 bg-white p-6 shadow-soft"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-sage/12 text-sage">
                  <item.icon className="h-6 w-6" />
                </span>
                <span className="text-4xl font-semibold text-ink/10">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 leading-7 text-ink/68">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
