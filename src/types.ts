export type DepartmentId =
  | 'quality-control'
  | 'quality-assurance'
  | 'microbiology'
  | 'production'
  | 'warehouse'
  | 'sops-list'
  | 'validation'
  | 'gmp-guide'
  | 'glp-guide'
  | 'gdp-guide'
  | 'audits'
  | 'usp'
  | 'sop-videos'
  | 'calculators'
  | 'ich'
  | 'who'
  | 'fda'
  | 'contact-us';

export interface Department {
  id: DepartmentId;
  name: string;
  shortName?: string;
  iconName: string; // Used to look up Lucide icon dynamically
  color: string; // e.g., 'emerald' or text/bg class combinations
  bgClass: string;
  iconColor: string;
  description: string;
}

export type UploadType = 'link' | 'file' | 'text';

export interface SopDocument {
  id?: string;
  title: string;
  description: string;
  content: string;
  departmentId: DepartmentId;
  type: UploadType;
  sourceUrl?: string; // If 'link'
  fileName?: string; // If 'file'
  fileSize?: string; // If 'file'
  fileType?: string; // If 'file' (e.g., 'application/pdf')
  createdAt: number;
  isFeatured: boolean;
  author: string;
  pdfBase64?: string; // Base64 data URI of the uploaded PDF file

  // USP Monograph specific optional properties
  uspType?: 'general-chapter' | 'monograph';
  monographCode?: string;
  monographAssay?: string;
  monographMobilePhase?: string;
  monographColumn?: string;
  monographFlowRate?: string;
  monographInjectionVol?: string;
  monographPh?: string;
  monographTolerance?: string;
  monographImpurities?: string;
  monographDiluent?: string;
  monographDetection?: string;
}

export interface AdminSettings {
  authKey: string;
}
