export type Brand = "Solucent" | "Fin4Sight Academy" | "SoluSight";

export interface ServiceItem {
  id: string;
  brand: Brand;
  category: string;
  name: string;
  description: string;
  usp: string;
  price: string;          // display string, e.g. "Mulai dari Rp 15.000.000"
  unit?: string;          // e.g. "/ bln", "/ proyek"
  includes?: string[];    // rincian "Termasuk:"
  featured?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  badge?: string;
  includes: string[];
  benefits: string[];
  price: string;
  unit?: string;
}

export type Dim = "fm" | "tc" | "ar" | "gr"; // financialMaturity, taxCompliance, auditReadiness, growthReadiness

export interface AssessmentScores {
  financialMaturity: number;
  taxCompliance: number;
  auditReadiness: number;
  growthReadiness: number;
  overall: number;
}

export interface AssessmentResult {
  scores: AssessmentScores;
  recommendedServices: string[];
  tier: "Foundation" | "Growth" | "Scale" | "Enterprise";
  summary: string;
}
