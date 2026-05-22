import { plans, whatsappUrl } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Plans() {
  return (
    <section id="planos" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionHeader
            eyebrow="Planos personalizados"
            title="Não é só escolher uma marmita. É montar uma rotina de alimentação."
            description="Você pode começar pequeno, abastecer o mês ou criar um menu totalmente ajustado para preferências, restrições e horários da casa."
          />
          <div className="rounded-md bg-ink p-6 text-white shadow-soft">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Atendimento guiado
            </p>
            <p className="mt-3 text-lg leading-8 text-white/80">
              O plano ideal nasce de uma conversa rápida pelo WhatsApp. A partir dela,
              ajustamos variedade, quantidade, ingredientes e frequência.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <article
              key={plan.title}
              className="group animate-reveal rounded-md border border-ink/10 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-clay/35 hover:bg-white hover:shadow-soft"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-tomato/10 text-tomato">
                <plan.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-ink">{plan.title}</h3>
              <p className="mt-3 leading-7 text-ink/68">{plan.description}</p>
              <ul className="mt-6 grid gap-3">
                {plan.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-3 text-sm text-ink/78">
                    <span className="h-2 w-2 rounded-full bg-sage" />
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <PrimaryLink href={whatsappUrl}>Quero personalizar meu plano</PrimaryLink>
        </div>
      </Container>
    </section>
  );
}
