import { LucideIcon } from "lucide-react";

export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: number;
  features: string[];
  recommended: boolean;
}

export interface MethodStep {
  number: number;
  title: string;
  description: string;
}

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}
