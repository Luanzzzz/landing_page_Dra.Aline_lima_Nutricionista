import { PainCard, MethodStep, FeatureItem } from './types';
import {
  Smartphone, BookOpen, Activity, MessageCircle,
  Zap, ShieldAlert, Leaf, BatteryLow, Wheat, Flame
} from 'lucide-react';

export const WHATSAPP_NUMBER = "5511976690933";

/** Pre-composed WhatsApp message for high-intent lead — opens a warm conversation */
export const WHATSAPP_MESSAGE =
  "Olá, Dra. Aline! Vi seu site e gostaria de saber mais sobre o acompanhamento nutricional integrativo.";

/** n8n webhook endpoint — update with your production URL after deploy */
export const N8N_WEBHOOK_URL = "https://seu-n8n.app/webhook/lead-aline";

// ─── Pain Cards (Dores do Público) ──────────────────────────────────────────

export const PAIN_CARDS: PainCard[] = [
  {
    icon: Flame,
    title: "Desconfortos Digestivos",
    description:
      "Inchaço constante, gases, síndrome do intestino irritável. Você já cansou de viver desconfortável após cada refeição.",
    tags: ["SII", "Inchaço", "Refluxo"],
  },
  {
    icon: ShieldAlert,
    title: "Doenças Autoimunes",
    description:
      "Hashimoto, lúpus, artrite reumatoide. A inflamação sistêmica começa no intestino — e é lá que tratamos.",
    tags: ["Hashimoto", "Lúpus", "Inflamação"],
  },
  {
    icon: Wheat,
    title: "Celíacos e Sensíveis",
    description:
      "Diagnóstico de celíacos ou sensibilidade ao glúten/lactose? Entendemos sua realidade melhor do que ninguém.",
    tags: ["Celíacos", "Glúten", "Lactose"],
  },
  {
    icon: BatteryLow,
    title: "Baixa Energia Crônica",
    description:
      "Cansaço mesmo dormindo bem, brain fog, falta de disposição. Seu intestino pode estar roubando sua vitalidade.",
    tags: ["Fadiga", "Brain Fog", "Sono"],
  },
];

// ─── Method Steps (Método RESULTA) ──────────────────────────────────────────

export const METHOD_STEPS: MethodStep[] = [
  {
    number: 1,
    title: "Mapeamento",
    subtitle: "Conhecer a fundo",
    description:
      "Analisamos seu questionário pré-consulta, histórico de peso e exames laboratoriais. Avaliação nutricional completa — Bioimpedância e Adipômetro — para entender seu corpo sem achismos.",
  },
  {
    number: 2,
    title: "Intervenção",
    subtitle: "Agir na causa",
    description:
      "Trabalho conjunto para resolver suas queixas. Prescrição personalizada de alimentos e suplementos com foco em atingir seu objetivo tratando a causa real — sem radicalismos ou dietas punitivas.",
  },
  {
    number: 3,
    title: "Sustentabilidade",
    subtitle: "Manter para sempre",
    description:
      "Fase final para garantir que os resultados durem. Consolidamos o novo estilo de vida promovendo sua autonomia, até a alta nutricional. Resultados que não dependem de você para sempre.",
  },
];

// ─── Features (Experiência Premium) ─────────────────────────────────────────

export const FEATURES: FeatureItem[] = [
  {
    icon: Smartphone,
    title: "App Exclusivo",
    description:
      "Acesse seu plano alimentar, lista de compras e receitas na palma da mão. 24h por dia.",
  },
  {
    icon: BookOpen,
    title: "Guia Cozinha Saudável",
    description:
      "E-book com receitas práticas e práticas para facilitar (e tornar prazerosa) sua rotina.",
  },
  {
    icon: Activity,
    title: "Bioimpedância",
    description:
      "Avaliação corporal por bioimpedância (presencial) ou medidas guiadas com protocolo clínico.",
  },
  {
    icon: MessageCircle,
    title: "Feedback Quinzenal",
    description:
      "Acompanhamento detalhado a cada 15 dias para ajustes finos e manutenção da motivação.",
  },
];

// ─── Pain Options for LeadModal checkbox ─────────────────────────────────────

export const LEAD_PAIN_OPTIONS = [
  "Inchaço e digestão lenta",
  "Doença autoimune diagnosticada",
  "Celíaco ou sensível ao glúten/lactose",
  "Cansaço e baixa energia crônica",
  "Emagrecimento sem resultado duradouro",
  "Outro",
];