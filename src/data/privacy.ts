export const supportRetentionMonths = 12;

export interface PrivacyDocument {
  title: string; updated: string; back: string; contents: string; intro: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
  linksTitle: string; links: { label: string; href: string }[]; contact: string;
}
