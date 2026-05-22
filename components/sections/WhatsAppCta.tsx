import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function WhatsAppCta() {
  return (
    <section className="bg-[#eef5de] py-20 sm:py-24">
      <Container>
        <div className="grid overflow-hidden rounded-md bg-ink shadow-soft lg:grid-cols-[1fr_0.8fr]">
          <div className="p-7 text-white sm:p-10 lg:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold">
              Vamos montar seu plano?
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              Conte sua rotina e receba uma sugestão de cardápio personalizada.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/76">
              Você responde algumas perguntas simples e recebe uma proposta com
              quantidade, frequência, estilos de prato e próximos passos.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#20bd5a] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
            >
              <MessageCircle className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
          </div>
          <div className="relative min-h-[280px]">
            <Image
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=88"
              alt="Pessoa preparando comida caseira em uma cozinha moderna"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
