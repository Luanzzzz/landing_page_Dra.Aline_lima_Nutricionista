import { LucideIcon } from "lucide-react";

export interface MethodStep {
  number: number;
  title: string;
  subtitle: string;
  description: string;
}

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface PainCard {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}

/** Data sent to the n8n webhook for lead classification */
export interface LeadFormData {
  nome: string;
  whatsapp: string;
  email: string;
  /** Pain checkboxes selected by the user — used by the n8n → LangChain workflow to score urgency */
  dores: string[];
}
