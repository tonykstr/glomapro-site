export interface TeamMember {
  name: string;
  role: string;
  response: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  metric: string;
  tags: string[];
  business: string;
  channel: string;
  assetType: string;
  outcome: string;
  challenge: string;
  approach: string;
  results: string;
  testimonial: string;
}

export interface ManifestoSlide {
  statement: string;
  policy: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}
