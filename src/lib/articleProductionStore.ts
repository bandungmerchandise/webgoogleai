import { ARTICLES, ArticleItem } from '../data/articles';

export const PRODUCTION_OVERRIDES_STORAGE_KEY = 'bdgmerch_article_production_overrides_v1';

export interface ArticleProductionOverride {
  productionNoteEnabled?: boolean;
  productionNoteTitle?: string;
  productionNote?: string;
  imageUrl?: string;
  alt?: string;
  caption?: string;
}

export type ArticleProductionOverridesMap = Record<string, ArticleProductionOverride>;

export function loadProductionOverrides(): ArticleProductionOverridesMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(PRODUCTION_OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProductionOverrides(overrides: ArticleProductionOverridesMap): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PRODUCTION_OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
}

export function clearProductionOverrides(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PRODUCTION_OVERRIDES_STORAGE_KEY);
}

export function applyProductionOverrides(
  article: ArticleItem,
  overrides?: ArticleProductionOverridesMap
): ArticleItem {
  const map = overrides ?? loadProductionOverrides();
  const ov = map[article.slug];
  if (!ov) return article;

  return {
    ...article,
    productionNoteEnabled:
      typeof ov.productionNoteEnabled === 'boolean'
        ? ov.productionNoteEnabled
        : article.productionNoteEnabled !== false,
    productionNoteTitle:
      typeof ov.productionNoteTitle === 'string'
        ? ov.productionNoteTitle
        : article.productionNoteTitle,
    productionNote:
      typeof ov.productionNote === 'string' ? ov.productionNote : article.productionNote,
    productionPhotoPlaceholder: {
      ...article.productionPhotoPlaceholder,
      imageUrl:
        typeof ov.imageUrl === 'string'
          ? ov.imageUrl.trim() || undefined
          : article.productionPhotoPlaceholder.imageUrl,
      alt:
        typeof ov.alt === 'string' ? ov.alt : article.productionPhotoPlaceholder.alt,
      caption:
        typeof ov.caption === 'string'
          ? ov.caption.trim() || undefined
          : article.productionPhotoPlaceholder.caption
    }
  };
}

export function getMergedArticles(overrides?: ArticleProductionOverridesMap): ArticleItem[] {
  const map = overrides ?? loadProductionOverrides();
  return ARTICLES.map((article) => applyProductionOverrides(article, map));
}

export function getMergedArticleBySlug(
  slug: string,
  overrides?: ArticleProductionOverridesMap
): ArticleItem | undefined {
  const base = ARTICLES.find((a) => a.slug === slug);
  if (!base) return undefined;
  return applyProductionOverrides(base, overrides);
}

export function generateArticlesTsFile(articles: ArticleItem[]): string {
  const cleanArticles = articles.map((a) => {
    const photoPlaceholder: Record<string, string> = {
      label: a.productionPhotoPlaceholder.label,
      alt: a.productionPhotoPlaceholder.alt
    };
    if (a.productionPhotoPlaceholder.caption?.trim()) {
      photoPlaceholder.caption = a.productionPhotoPlaceholder.caption.trim();
    }
    if (a.productionPhotoPlaceholder.imageUrl?.trim()) {
      photoPlaceholder.imageUrl = a.productionPhotoPlaceholder.imageUrl.trim();
    }

    const out: Record<string, unknown> = {
      slug: a.slug,
      title: a.title
    };
    if (a.coverTitle) out.coverTitle = a.coverTitle;
    out.category = a.category;
    if (a.tags && a.tags.length > 0) out.tags = a.tags;
    out.excerpt = a.excerpt;
    out.tldr = a.tldr;
    out.publishedAt = a.publishedAt;
    out.updatedAt = a.updatedAt;
    out.readTime = a.readTime;
    out.coverImage = a.coverImage ?? '';
    out.coverAlt = a.coverAlt;
    out.sections = a.sections;
    if (a.productionNoteTitle?.trim()) {
      out.productionNoteTitle = a.productionNoteTitle.trim();
    }
    if (typeof a.productionNoteEnabled === 'boolean') {
      out.productionNoteEnabled = a.productionNoteEnabled;
    }
    out.productionNote = a.productionNote;
    out.productionPhotoPlaceholder = photoPlaceholder;
    out.faqs = a.faqs;
    out.relatedProduct = a.relatedProduct;
    out.relatedCatalogCategory = a.relatedCatalogCategory;
    out.relatedSlugs = a.relatedSlugs;
    return out;
  });

  const articlesJson = JSON.stringify(cleanArticles, null, 2);

  return `export type ArticleCategory =
  | 'Gelang Karet'
  | 'Gantungan Kunci Karet'
  | 'Pin Enamel'
  | 'Kaos & Apparel'
  | 'Event & Korporasi';

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ProductionPhotoPlaceholder {
  label: string;
  alt: string;
  caption?: string;
  /** Isi dengan path lokal seperti '/images/artikel/nama-foto.jpg' atau URL foto produksi asli. */
  imageUrl?: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  /** Judul singkat untuk kartu grafis cover default bertema #141414 & #F5FF25. */
  coverTitle?: string;
  category: ArticleCategory;
  /** Topik pendukung opsional (mis: "Panduan", "Tips Event", "Bahan & Sablon"). */
  tags?: string[];
  excerpt: string;
  tldr: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  /**
   * Biarkan kosong ('') untuk menampilkan kartu grafis/tipografi brand bdgmerch.
   * Ganti dengan foto produksi asli di folder public/images/artikel/, misalnya:
   * coverImage: '/images/artikel/gelang-karet-emboss-deboss.jpg'
   */
  coverImage?: string;
  coverAlt: string;
  sections: ArticleSection[];
  productionNoteTitle?: string;
  productionNoteEnabled?: boolean;
  productionNote: string;
  productionPhotoPlaceholder: ProductionPhotoPlaceholder;
  faqs: ArticleFaq[];
  relatedProduct: string;
  relatedCatalogCategory: 'all' | 'apparel' | 'rubber' | 'accessories' | 'bags' | 'headwear' | 'packaging';
  relatedSlugs: string[];
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Gelang Karet',
  'Gantungan Kunci Karet',
  'Pin Enamel',
  'Kaos & Apparel',
  'Event & Korporasi'
];

export const ARTICLES: ArticleItem[] = ${articlesJson};

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: ArticleItem, limit = 3): ArticleItem[] {
  const mapped = article.relatedSlugs
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is ArticleItem => Boolean(a && a.slug !== article.slug));
  if (mapped.length >= limit) return mapped.slice(0, limit);
  const rest = ARTICLES.filter(
    (a) => a.slug !== article.slug && !mapped.some((m) => m.slug === a.slug)
  );
  return [...mapped, ...rest].slice(0, limit);
}

export function formatIndonesianDate(isoDate: string): string {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  if (isNaN(monthIdx) || isNaN(day) || !months[monthIdx]) return isoDate;
  return \`\${day} \${months[monthIdx]} \${year}\`;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\\s+/).length;
}
`;
}
