import {
  CalendarDays,
  ChefHat,
  Clock3,
  HeartHandshake,
  Home,
  Leaf,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";

// Main content hub: update business info, sections, gallery and FAQ here.
// Components read from this file so routine content edits stay beginner-friendly.
export const business = {
  name: "Sabor e Rotina",
  tagline: "Comida caseira feita para a sua rotina.",
  phone: "5531991128911",
  displayPhone: "(31) 99112-8911",
  whatsappText:
    "Olá! Quero montar um plano de marmitas personalizadas para minha rotina.",
  city: "São Paulo",
  instagram: "@saborerotina",
};

export const navItems = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Planos", href: "#planos" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "FAQ", href: "#faq" },
];

export const howItWorks = [
  {
    icon: MessageCircle,
    title: "Conte sua rotina",
    description:
      "Entendemos preferências, restrições, horários, objetivos e para quantas pessoas você precisa cozinhar.",
  },
  {
    icon: ChefHat,
    title: "Criamos seu cardápio",
    description:
      "Montamos combinações caseiras, equilibradas e variadas para a sua semana ou mês.",
  },
  {
    icon: PackageCheck,
    title: "Você recebe congelado",
    description:
      "As refeições chegam porcionadas, etiquetadas e prontas para aquecer quando a rotina apertar.",
  },
];

export const plans = [
  {
    icon: Clock3,
    title: "Semana prática",
    description:
      "Ideal para home office e profissionais com agenda cheia que querem almoço e jantar resolvidos.",
    details: ["5 a 10 refeições", "Cardápio rotativo", "Entrega semanal"],
  },
  {
    icon: CalendarDays,
    title: "Mês planejado",
    description:
      "Para famílias e rotinas intensas que preferem abastecer o freezer com variedade e previsibilidade.",
    details: ["20 a 40 refeições", "Preferências por pessoa", "Reposição programada"],
  },
  {
    icon: Sparkles,
    title: "Menu sob medida",
    description:
      "Ajustado para necessidades alimentares, ingredientes favoritos e pratos afetivos da sua casa.",
    details: ["Sem cardápio engessado", "Porções flexíveis", "Acompanhamento próximo"],
  },
];

export const benefits = [
  {
    icon: Home,
    title: "Comida de verdade",
    description: "Preparos caseiros, tempero cuidadoso e pratos com cara de almoço em família.",
  },
  {
    icon: Leaf,
    title: "Leve sem ser restrito",
    description: "Opções equilibradas para quem busca saúde sem transformar a marca em dieta fitness.",
  },
  {
    icon: Users,
    title: "Serve a casa toda",
    description: "Planos para uma pessoa, casal, crianças, idosos ou diferentes rotinas no mesmo lar.",
  },
  {
    icon: ShieldCheck,
    title: "Congelamento seguro",
    description: "Porções identificadas para manter sabor, organização e praticidade no freezer.",
  },
  {
    icon: Utensils,
    title: "Variedade semanal",
    description: "Pratos brasileiros, acompanhamentos coloridos e combinações que não enjoam.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento próximo",
    description: "Ajustes feitos por conversa, com escuta real sobre sua rotina e preferências.",
  },
];

export const gallery = [
  {
    title: "Frango ao molho da casa",
    alt: "Prato caseiro com frango, arroz, legumes e ervas frescas",
    image:
      "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Bowls coloridos",
    alt: "Marmita saudável com legumes, grãos e proteína",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Conforto brasileiro",
    alt: "Comida caseira com arroz, feijão, carne e salada",
    image:
      "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Porções para congelar",
    alt: "Refeições preparadas e organizadas em potes",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=85",
  },
];

export const testimonials = [
  {
    quote:
      "Eu trabalho de casa e parei de pular almoço. As marmitas têm gosto de comida fresca, não de solução improvisada.",
    name: "Marina L.",
    role: "Designer em home office",
  },
  {
    quote:
      "Ajudou muito na rotina da família. Cada um tem preferências diferentes e o cardápio veio bem pensado.",
    name: "Renato P.",
    role: "Pai de dois filhos",
  },
  {
    quote:
      "Gosto porque é prático, mas continua parecendo comida feita por alguém que se importa.",
    name: "Bianca S.",
    role: "Advogada",
  },
];

export const faqs = [
  {
    question: "As refeições são apenas fitness?",
    answer:
      "Não. A proposta é comida caseira personalizada. Podemos montar opções mais leves, mas também pratos afetivos, familiares e confortáveis.",
  },
  {
    question: "Posso escolher ingredientes que não gosto?",
    answer:
      "Sim. O cardápio é criado a partir das suas preferências, restrições, rotina e necessidades alimentares.",
  },
  {
    question: "Os planos são semanais ou mensais?",
    answer:
      "Trabalhamos com pedidos avulsos, planos semanais e planos mensais. A frequência ideal é definida na conversa inicial.",
  },
  {
    question: "Como as marmitas são entregues?",
    answer:
      "As refeições são entregues congeladas, porcionadas e identificadas para facilitar a organização no freezer.",
  },
];

export const whatsappUrl = `https://wa.me/${business.phone}?text=${encodeURIComponent(
  business.whatsappText,
)}`;
