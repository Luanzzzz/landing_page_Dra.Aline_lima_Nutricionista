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

export interface LeadFormData {
  nome: string;
  whatsapp: string;
  email: string;
  /** Queixas selecionadas — enviadas como `queixa` na API. */
  dores: string[];
  /** Campo honeypot; deve permanecer vazio. */
  website: string;
}
