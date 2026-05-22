import Image from "next/image";
import { gallery } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Gallery() {
  return (
    <section id="cardapio" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Galeria"
          title="Comida que resolve a rotina sem perder cara de casa."
          description="As combinações mudam conforme preferências, disponibilidade de ingredientes e objetivos de cada cliente."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((meal, index) => (
            <article
              key={meal.title}
              className="group animate-reveal overflow-hidden rounded-md bg-ink shadow-soft"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={meal.image}
                  alt={meal.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/78 via-transparent to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 text-lg font-semibold text-white">
                  {meal.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
