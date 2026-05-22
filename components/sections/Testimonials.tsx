import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Testimonials() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Depoimentos"
          title="Rotinas diferentes, a mesma sensação de alívio na hora da refeição."
          description="A personalização ajuda cada cliente a manter praticidade sem abrir mão do próprio jeito de comer."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="animate-reveal rounded-md border border-ink/10 bg-white p-6 shadow-soft"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <Quote className="h-8 w-8 text-gold" />
              <p className="mt-5 text-lg leading-8 text-ink/78">
                “{testimonial.quote}”
              </p>
              <div className="mt-6 border-t border-ink/10 pt-5">
                <p className="font-semibold text-ink">{testimonial.name}</p>
                <p className="mt-1 text-sm text-ink/58">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
