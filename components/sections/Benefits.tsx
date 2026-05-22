import { benefits } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Benefits() {
  return (
    <section id="beneficios" className="bg-[#eef5de] py-20 sm:py-24">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Benefícios"
          title="Praticidade moderna com cuidado de cozinha artesanal."
          description="Para home office, famílias, profissionais ocupados e pessoas que querem comer melhor sem transformar a alimentação em mais uma tarefa."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="animate-reveal rounded-md bg-white p-6 shadow-[0_1px_0_rgba(37,49,47,0.08)]"
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <benefit.icon className="h-7 w-7 text-clay" />
              <h3 className="mt-5 text-lg font-semibold text-ink">{benefit.title}</h3>
              <p className="mt-3 leading-7 text-ink/66">{benefit.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
