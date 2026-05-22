import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Faq() {
  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader
            eyebrow="FAQ"
            title="Perguntas comuns antes de montar seu cardápio."
            description="Aqui estão as respostas rápidas. Os detalhes finos ficam mais fáceis em uma conversa pelo WhatsApp."
          />

          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-md border border-ink/10 bg-cream p-5 open:bg-white open:shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-clay transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 leading-7 text-ink/68">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
