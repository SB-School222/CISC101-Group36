export interface ResearchRow {
  feature: string;
  analysis: string;
  whyItMatters: string;
}

export interface SourceInfo {
  name: string;
  url: string;
  summary: string;
}

export interface ResearchResult {
  status: 'success' | 'partial' | 'invalid' | 'not_found';
  message?: string;
  companyName?: string;
  table?: ResearchRow[];
  sources?: SourceInfo[];
  disclaimer?: string;
}
