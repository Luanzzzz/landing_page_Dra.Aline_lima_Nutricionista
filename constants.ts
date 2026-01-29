import { Plan, MethodStep, FeatureItem } from './types';
import { Smartphone, BookOpen, Activity, MessageCircle } from 'lucide-react';

export const WHATSAPP_NUMBER = "5511976690933";
export const WHATSAPP_MESSAGE = "Olá, Dra. Aline! Gostaria de saber mais sobre os planos de acompanhamento nutricional.";

export const PLANS: Plan[] = [
  {
    id: 'start',
    name: "Start Express",
    duration: "30 dias",
    price: 359.00,
    features: [
      "Plano Alimentar Personalizado",
      "Acesso ao App exclusivo",
      "Suporte via Chat (horário comercial)",
      "1 Consulta Online"
    ],
    recommended: false
  },
  {
    id: 'transformacao',
    name: "Transformação",
    duration: "60 dias",
    price: 678.00,
    features: [
      "Todo o plano Start",
      "Ajustes no plano após 30 dias",
      "Guia 'Cozinha Saudável'",
      "2 Consultas Online"
    ],
    recommended: false
  },
  {
    id: 'vitalidade',
    name: "Protocolo Vitalidade",
    duration: "90 dias",
    price: 959.00,
    features: [
      "Todo o plano Transformação",
      "Bioimpedância (para presencial)",
      "Feedback quinzenal detalhado",
      "3 Consultas com a Dra. Aline"
    ],
    recommended: true
  },
  {
    id: 'mentoria',
    name: "Mentoria Integrativa",
    duration: "Semestral",
    price: 1890.00,
    features: [
      "Acompanhamento Premium",
      "Ajustes ilimitados no plano",
      "Suporte prioritário no WhatsApp",
      "6 Consultas Mensais"
    ],
    recommended: false
  }
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: 1,
    title: "Mapeamento",
    description: "O início da nossa jornada. Analiso seu questionário pré-consulta, histórico de peso e exames laboratoriais. Realizamos uma avaliação nutricional completa (Bioimpedância e Adipômetro) para entender seu corpo a fundo."
  },
  {
    number: 2,
    title: "Intervenção",
    description: "Trabalho conjunto para resolver suas queixas. Aqui, entrego sua prescrição personalizada de alimentos e suplementos necessários. O foco é atingir seu objetivo tratando a causa, sem radicalismos."
  },
  {
    number: 3,
    title: "Manutenção",
    description: "Fase final para garantir a sustentabilidade dos resultados. Espaçamos estrategicamente as consultas para promover sua autonomia e consolidar o novo estilo de vida até a alta nutricional."
  }
];

export const FEATURES: FeatureItem[] = [
  {
    icon: Smartphone,
    title: "App Exclusivo",
    description: "Acesse seu plano, lista de compras e receitas na palma da sua mão."
  },
  {
    icon: BookOpen,
    title: "Guia Cozinha Saudável",
    description: "E-book com receitas práticas para facilitar sua rotina."
  },
  {
    icon: Activity,
    title: "Análise Corporal",
    description: "Avaliação por bioimpedância (presencial) ou medidas guiadas."
  },
  {
    icon: MessageCircle,
    title: "Feedback Constante",
    description: "Acompanhamento quinzenal para ajustes e motivação."
  }
];