import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  PenSquare,
  Plus,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  ArticleCategory,
  ArticleFaq,
  ArticleItem,
  ArticleSection,
  countWords
} from '../data/articles';
import { ArticleDetailPage } from './ArticleDetailPage';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

interface EditableSection {
  heading: string;
  paragraphsText: string;
  bulletsText: string;
  tableCaption: string;
  tableHeadersText: string;
  tableRowsText: string;
}

interface ArticleEditorPageProps {
  getWhatsAppUrl: (message: string) => string;
  onGoAdmin?: () => void;
}

const CATALOG_OPTIONS: { value: ArticleItem['relatedCatalogCategory']; label: string }[] = [
  { value: 'rubber', label: 'Rubber Merchandise (Gelang & Keychain)' },
  { value: 'apparel', label: 'Apparel & Seragam (Kaos, Hoodie, Polo)' },
  { value: 'accessories', label: 'Aksesoris & Badge (Pin Enamel, Lanyard)' },
  { value: 'bags', label: 'Tas & Pouch' },
  { value: 'headwear', label: 'Topi & Headwear' },
  { value: 'packaging', label: 'Packaging & Souvenir Set' },
  { value: 'all', label: 'Semua Katalog Produk' }
];

const CATEGORY_DEFAULTS: Record<
  ArticleCategory,
  { relatedProduct: string; relatedCatalogCategory: ArticleItem['relatedCatalogCategory'] }
> = {
  'Gelang Karet': { relatedProduct: 'Gelang Karet / Rubber Wristband PVC', relatedCatalogCategory: 'rubber' },
  'Gantungan Kunci Karet': { relatedProduct: 'Gantungan Kunci Karet 3D', relatedCatalogCategory: 'rubber' },
  'Pin Enamel': { relatedProduct: 'Pin Enamel Logam', relatedCatalogCategory: 'accessories' },
  'Kaos & Apparel': { relatedProduct: 'Kaos & Custom Apparel', relatedCatalogCategory: 'apparel' },
  'Event & Korporasi': { relatedProduct: 'Paket Merchandise Event & Korporasi', relatedCatalogCategory: 'packaging' }
};

export const ArticleEditorPage: React.FC<ArticleEditorPageProps> = ({
  getWhatsAppUrl,
  onGoAdmin
}) => {
  const today = new Date().toISOString().slice(0, 10);

  const [title, setTitle] = useState('');
  const [coverTitle, setCoverTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [autoSlug, setAutoSlug] = useState(true);
  const [category, setCategory] = useState<ArticleCategory>('Gelang Karet');
  const [tagsText, setTagsText] = useState('');
  const [publishedAt, setPublishedAt] = useState(today);
  const [updatedAt, setUpdatedAt] = useState(today);
  const [readTime, setReadTime] = useState('4 menit baca');
  const [coverImage, setCoverImage] = useState('');
  const [coverAlt, setCoverAlt] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [tldr, setTldr] = useState('');
  const [productionNote, setProductionNote] = useState('');
  const [photoLabel, setPhotoLabel] = useState('');
  const [photoAlt, setPhotoAlt] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [relatedProduct, setRelatedProduct] = useState('Gelang Karet / Rubber Wristband PVC');
  const [relatedCatalogCategory, setRelatedCatalogCategory] =
    useState<ArticleItem['relatedCatalogCategory']>('rubber');
  const [relatedSlugsText, setRelatedSlugsText] = useState('');
  const [sections, setSections] = useState<EditableSection[]>([
    {
      heading: 'Apa perbedaan utama produk ini untuk kebutuhan Anda?',
      paragraphsText: '',
      bulletsText: '',
      tableCaption: '',
      tableHeadersText: 'Aspek | Opsi A | Opsi B',
      tableRowsText: ''
    }
  ]);
  const [faqs, setFaqs] = useState<ArticleFaq[]>([
    { question: '', answer: '' },
    { question: '', answer: '' },
    { question: '', answer: '' }
  ]);
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (autoSlug) setSlug(slugify(val));
  };

  const handleCategoryChange = (nextCategory: ArticleCategory) => {
    setCategory(nextCategory);
    const defaults = CATEGORY_DEFAULTS[nextCategory];
    if (defaults) {
      setRelatedProduct(defaults.relatedProduct);
      setRelatedCatalogCategory(defaults.relatedCatalogCategory);
    }
  };

  const builtArticle: ArticleItem = useMemo(() => {
    const parsedSections: ArticleSection[] = sections
      .filter((s) => s.heading.trim() || s.paragraphsText.trim())
      .map((s) => {
        const paragraphs = s.paragraphsText
          .split(/\n{2,}|\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        const bullets = s.bulletsText
          .split('\n')
          .map((b) => b.trim())
          .filter(Boolean);
        const headers = s.tableHeadersText
          .split('|')
          .map((h) => h.trim())
          .filter(Boolean);
        const rows = s.tableRowsText
          .split('\n')
          .map((line) =>
            line
              .split('|')
              .map((cell) => cell.trim())
              .filter((_, i) => i < headers.length)
          )
          .filter((r) => r.some(Boolean));

        return {
          heading: s.heading.trim() || 'Bagian Artikel?',
          paragraphs,
          ...(bullets.length > 0 ? { bullets } : {}),
          ...(headers.length > 0 && rows.length > 0
            ? {
                table: {
                  ...(s.tableCaption.trim() ? { caption: s.tableCaption.trim() } : {}),
                  headers,
                  rows
                }
              }
            : {})
        };
      });

    const parsedFaqs = faqs.filter((f) => f.question.trim() && f.answer.trim());
    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    return {
      slug: slug.trim() || slugify(title) || 'artikel-baru-bdgmerch',
      title: title.trim() || 'Judul Artikel Baru',
      ...(coverTitle.trim() ? { coverTitle: coverTitle.trim() } : {}),
      category,
      ...(parsedTags.length > 0 ? { tags: parsedTags } : {}),
      excerpt: excerpt.trim(),
      tldr: tldr.trim(),
      publishedAt,
      updatedAt: updatedAt || publishedAt,
      readTime: readTime.trim() || '4 menit baca',
      coverImage: coverImage.trim(),
      coverAlt:
        coverAlt.trim() ||
        `${category} — ${title.trim() || 'panduan merchandise custom'} produksi bdgmerch Bandung`,
      sections: parsedSections,
      productionNote: productionNote.trim(),
      productionPhotoPlaceholder: {
        label: photoLabel.trim() || 'Simpan foto asli di public/images/artikel/... lalu isi imageUrl',
        alt: photoAlt.trim() || `Foto asli ${category} hasil produksi bdgmerch Bandung`,
        ...(photoUrl.trim() ? { imageUrl: photoUrl.trim() } : {})
      },
      faqs: parsedFaqs,
      relatedProduct: relatedProduct.trim(),
      relatedCatalogCategory,
      relatedSlugs: relatedSlugsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    };
  }, [
    title,
    coverTitle,
    slug,
    category,
    tagsText,
    excerpt,
    tldr,
    publishedAt,
    updatedAt,
    readTime,
    coverImage,
    coverAlt,
    sections,
    productionNote,
    photoLabel,
    photoAlt,
    photoUrl,
    faqs,
    relatedProduct,
    relatedCatalogCategory,
    relatedSlugsText
  ]);

  // Live 6-Blok GEO Google Validation Checklist
  const tldrWordCount = countWords(tldr);
  const tableCount = builtArticle.sections.filter((s) => s.table && s.table.rows.length > 0).length;
  const h2Count = builtArticle.sections.length;
  const h2QuestionCount = builtArticle.sections.filter((s) => s.heading.trim().endsWith('?')).length;
  const validFaqCount = builtArticle.faqs.length;

  const geoChecklist = [
    {
      label: `1. Blok TL;DR 40–60 kata (saat ini: ${tldrWordCount} kata)`,
      ok: tldrWordCount >= 40 && tldrWordCount <= 60
    },
    {
      label: `2. Minimal 1 tabel spesifikasi/perbandingan (saat ini: ${tableCount})`,
      ok: tableCount >= 1
    },
    {
      label: `3. Semua subjudul H2 berbentuk pertanyaan (${h2QuestionCount}/${h2Count})`,
      ok: h2Count > 0 && h2QuestionCount === h2Count
    },
    {
      label: '4. Catatan Produksi bdgmerch & alt text foto asli terisi',
      ok: productionNote.trim().length > 15 && photoAlt.trim().length > 10
    },
    {
      label: '5. Tautan internal katalog/produk terkait terisi',
      ok: Boolean(relatedProduct.trim() && relatedCatalogCategory)
    },
    {
      label: `6. Minimal 3 FAQ singkat (${validFaqCount}/3) + tanggal terbit & update`,
      ok: validFaqCount >= 3 && Boolean(publishedAt && updatedAt)
    }
  ];
  const passedCount = geoChecklist.filter((c) => c.ok).length;

  const jsonSnippet = useMemo(() => JSON.stringify(builtArticle, null, 2), [builtArticle]);
  const tsSnippet = useMemo(
    () => `// Tempelkan objek ini ke array ARTICLES di src/data/articles.ts\n${jsonSnippet},\n`,
    [jsonSnippet]
  );

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(`${jsonSnippet},`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = (ext: 'ts' | 'json') => {
    const content = ext === 'ts' ? tsSnippet : jsonSnippet;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${builtArticle.slug}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateSection = (idx: number, patch: Partial<EditableSection>) => {
    setSections((prev) => prev.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec)));
  };

  const updateFaq = (idx: number, patch: Partial<ArticleFaq>) => {
    setFaqs((prev) => prev.map((f, i) => (i === idx ? { ...f, ...patch } : f)));
  };

  return (
    <div className="py-10 sm:py-12 max-w-6xl mx-auto px-5 sm:px-8 animate-fadeIn">
      <Helmet>
        <title>Tulis Artikel Baru (Internal) — bdgmerch</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] text-[#F5FF25] text-[11px] font-black uppercase tracking-wider mb-2">
            <PenSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Utility Internal • noindex</span>
          </p>
          <h1 className="text-2xl sm:text-4xl font-black uppercase text-[#141414]">
            Tulis Artikel (Standar 6-Blok GEO)
          </h1>
          <p className="text-xs sm:text-sm text-neutral-700 font-medium mt-1">
            Lengkapi checklist 6-Blok GEO Google di kanan sebelum Copy/Download ke <code className="bg-neutral-200 px-1.5 py-0.5 rounded font-bold">src/data/articles.ts</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onGoAdmin && (
            <button
              type="button"
              onClick={onGoAdmin}
              className="bg-[#141414] text-[#F5FF25] border-2 border-[#141414] rounded-full px-4 py-2.5 text-xs font-black uppercase inline-flex items-center justify-center gap-2 shadow-[3px_3px_0px_#F5FF25] cursor-pointer hover:bg-neutral-800 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Dashboard Admin</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="bg-[#F5FF25] text-[#141414] border-2 border-[#141414] rounded-full px-5 py-2.5 text-xs font-black uppercase inline-flex items-center justify-center gap-2 shadow-[3px_3px_0px_#141414] cursor-pointer shrink-0"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>{showPreview ? 'Kembali ke Editor' : 'Preview Artikel'}</span>
          </button>
        </div>
      </header>

      {showPreview ? (
        <div className="border-2 border-dashed border-[#141414] rounded-3xl p-2 bg-neutral-100">
          <ArticleDetailPage
            article={builtArticle}
            onGoHome={() => {}}
            onGoList={() => {}}
            onOpenArticle={() => {}}
            onOpenCatalog={() => {}}
            getWhatsAppUrl={getWhatsAppUrl}
            isPreview
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 sm:p-6 shadow-[5px_5px_0px_#141414] space-y-4">
              <h2 className="text-sm font-black uppercase text-[#141414] border-b border-neutral-200 pb-2">
                Blok 1 &amp; Metadata Utama
              </h2>

              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">Judul Artikel (H1)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Contoh: Tips Memilih Gantungan Kunci Karet 3D untuk Komunitas"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#141414] text-sm font-semibold bg-neutral-50 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setAutoSlug(false);
                      setSlug(slugify(e.target.value));
                    }}
                    placeholder="otomatis-dari-judul"
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-mono bg-neutral-50 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Kategori Produk</label>
                  <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value as ArticleCategory)}
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50 focus:bg-white focus:outline-none"
                  >
                    {ARTICLE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">
                  Tags Topik (opsional, pisahkan koma)
                </label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="Contoh: Panduan, Tips Event, Bahan & Sablon"
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Tanggal Terbit</label>
                  <input
                    type="date"
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Tanggal Update</label>
                  <input
                    type="date"
                    value={updatedAt}
                    onChange={(e) => setUpdatedAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Estimasi Baca</label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">
                  Blok 1 — TL;DR / Jawaban Instan (wajib 40–60 kata)
                </label>
                <textarea
                  rows={3}
                  value={tldr}
                  onChange={(e) => setTldr(e.target.value)}
                  placeholder="Langsung jawab inti topik dalam 40–60 kata tanpa basa-basi."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                />
                <span className={`text-[11px] font-bold mt-1 block ${tldrWordCount >= 40 && tldrWordCount <= 60 ? 'text-emerald-700' : 'text-amber-700'}`}>
                  Jumlah kata: {tldrWordCount} kata (target 40–60 kata)
                </span>
              </div>

              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">Excerpt / Meta Description</label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="1 kalimat padat fakta untuk card artikel dan hasil pencarian Google."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">
                    Judul Singkat Kartu Cover (opsional)
                  </label>
                  <input
                    type="text"
                    value={coverTitle}
                    onChange={(e) => setCoverTitle(e.target.value)}
                    placeholder="Kosongkan agar memakai Judul H1 pada kartu grafis #141414/#F5FF25"
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black text-[#141414] mb-1">
                      Path / URL Cover Image (opsional)
                    </label>
                    <input
                      type="text"
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      placeholder="/images/artikel/nama-foto.jpg"
                      className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-mono bg-neutral-50 focus:bg-white focus:outline-none"
                    />
                    <span className="text-[10px] text-neutral-500 font-medium block mt-1">
                      Kosongkan untuk menampilkan kartu grafis brand bdgmerch.
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-[#141414] mb-1">
                      Alt Text Cover (sebut produk &amp; bdgmerch)
                    </label>
                    <input
                      type="text"
                      value={coverAlt}
                      onChange={(e) => setCoverAlt(e.target.value)}
                      placeholder="Contoh: Foto gelang karet PVC emboss produksi bdgmerch"
                      className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Blok 2 & 3: Sections + Table */}
            <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 sm:p-6 shadow-[5px_5px_0px_#141414] space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                <h2 className="text-sm font-black uppercase text-[#141414]">Blok 2 &amp; 3 — Section Pertanyaan (H2) &amp; Tabel</h2>
                <button
                  type="button"
                  onClick={() =>
                    setSections((prev) => [
                      ...prev,
                      { heading: '', paragraphsText: '', bulletsText: '', tableCaption: '', tableHeadersText: '', tableRowsText: '' }
                    ])
                  }
                  className="bg-[#F5FF25] text-[#141414] border-2 border-[#141414] rounded-lg px-2.5 py-1 text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tambah Section</span>
                </button>
              </div>

              {sections.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-neutral-50 border border-[#141414]/25 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#141414]">Section {idx + 1}</span>
                    {sections.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setSections((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-red-600 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Subjudul H2 (akhiri dengan tanda tanya ?)"
                    value={sec.heading}
                    onChange={(e) => updateSection(idx, { heading: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#141414] text-xs font-bold bg-white"
                  />
                  <textarea
                    rows={3}
                    placeholder="Paragraf padat fakta (pisahkan baris baru untuk paragraf baru)"
                    value={sec.paragraphsText}
                    onChange={(e) => updateSection(idx, { paragraphsText: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#141414] text-xs font-medium bg-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Bullet opsional (1 baris = 1 poin)"
                    value={sec.bulletsText}
                    onChange={(e) => updateSection(idx, { bulletsText: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#141414] text-xs font-medium bg-white"
                  />
                  <div className="pt-2 border-t border-neutral-200 space-y-2">
                    <span className="text-[11px] font-black text-neutral-600 block">Tabel Spesifikasi / Perbandingan (wajib min. 1 per artikel)</span>
                    <input
                      type="text"
                      placeholder="Judul tabel (caption)"
                      value={sec.tableCaption}
                      onChange={(e) => updateSection(idx, { tableCaption: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-lg border border-neutral-400 text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Header kolom (pisahkan |)"
                      value={sec.tableHeadersText}
                      onChange={(e) => updateSection(idx, { tableHeadersText: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-lg border border-neutral-400 text-xs bg-white font-mono"
                    />
                    <textarea
                      rows={2}
                      placeholder="Baris tabel (1 baris = 1 row, pisahkan sel dengan |)"
                      value={sec.tableRowsText}
                      onChange={(e) => updateSection(idx, { tableRowsText: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-lg border border-neutral-400 text-xs bg-white font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Blok 4 & 5: Catatan Produksi, Placeholder Foto, & Tautan Katalog */}
            <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 sm:p-6 shadow-[5px_5px_0px_#141414] space-y-4">
              <h2 className="text-sm font-black uppercase text-[#141414] border-b border-neutral-200 pb-2">
                Blok 4 &amp; 5 — Catatan Produksi, Foto Asli &amp; Tautan Katalog
              </h2>
              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">
                  Catatan Produksi bdgmerch (tips praktis sejak 2012)
                </label>
                <textarea
                  rows={3}
                  value={productionNote}
                  onChange={(e) => setProductionNote(e.target.value)}
                  placeholder="Contoh: Dari pengalaman produksi sejak 2012, ..."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Label Placeholder Foto Asli</label>
                  <input
                    type="text"
                    value={photoLabel}
                    onChange={(e) => setPhotoLabel(e.target.value)}
                    placeholder="Ganti dengan foto asli hasil produksi ..."
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs bg-neutral-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Path / URL Foto Asli (opsional)</label>
                  <input
                    type="text"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder="/images/artikel/foto-produksi.jpg"
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-mono bg-neutral-50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">Alt Text Foto Asli (wajib deskriptif)</label>
                <input
                  type="text"
                  value={photoAlt}
                  onChange={(e) => setPhotoAlt(e.target.value)}
                  placeholder="Foto asli hasil produksi ... oleh bdgmerch Bandung"
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs bg-neutral-50"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Nama Produk Terkait</label>
                  <input
                    type="text"
                    value={relatedProduct}
                    onChange={(e) => setRelatedProduct(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#141414] mb-1">Tautan Kategori Katalog</label>
                  <select
                    value={relatedCatalogCategory}
                    onChange={(e) =>
                      setRelatedCatalogCategory(e.target.value as ArticleItem['relatedCatalogCategory'])
                    }
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50"
                  >
                    {CATALOG_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">Slug Artikel Terkait (pisahkan koma)</label>
                <input
                  type="text"
                  value={relatedSlugsText}
                  onChange={(e) => setRelatedSlugsText(e.target.value)}
                  placeholder="slug-1, slug-2"
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#141414] text-xs font-mono bg-neutral-50"
                />
              </div>
            </div>

            {/* Blok 6: FAQs */}
            <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 sm:p-6 shadow-[5px_5px_0px_#141414] space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                <h2 className="text-sm font-black uppercase text-[#141414]">Blok 6 — FAQ Singkat (wajib min. 3)</h2>
                <button
                  type="button"
                  onClick={() => setFaqs((prev) => [...prev, { question: '', answer: '' }])}
                  className="bg-[#F5FF25] text-[#141414] border-2 border-[#141414] rounded-lg px-2.5 py-1 text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tambah FAQ</span>
                </button>
              </div>
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-neutral-50 border border-[#141414]/25 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-black text-neutral-700">FAQ {idx + 1}</span>
                    {faqs.length > 3 && (
                      <button
                        type="button"
                        onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-red-600 text-[11px] font-bold cursor-pointer"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Pertanyaan"
                    value={faq.question}
                    onChange={(e) => updateFaq(idx, { question: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-[#141414] text-xs font-bold bg-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Jawaban ringkas dan faktual"
                    value={faq.answer}
                    onChange={(e) => updateFaq(idx, { answer: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-[#141414] text-xs font-medium bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Checklist & Output Column */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            {/* Live 6-Blok GEO Checklist */}
            <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[5px_5px_0px_#141414] space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                <h2 className="text-sm font-black uppercase text-[#141414]">
                  Checklist 6-Blok GEO Google
                </h2>
                <span
                  className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border border-[#141414] ${
                    passedCount === 6 ? 'bg-[#F5FF25] text-[#141414]' : 'bg-neutral-100 text-[#141414]'
                  }`}
                >
                  {passedCount}/6 Lulus
                </span>
              </div>
              <ul className="space-y-2 text-xs font-bold">
                {geoChecklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 leading-snug">
                    {item.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span className={item.ok ? 'text-[#141414]' : 'text-neutral-600'}>
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Code Output */}
            <div className="bg-[#141414] text-white border-2 border-[#141414] rounded-2xl p-5 shadow-[5px_5px_0px_#F5FF25] space-y-4">
              <h2 className="text-sm font-black uppercase text-[#F5FF25]">
                Output Kode Artikel
              </h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="bg-[#F5FF25] text-[#141414] font-black text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                  <span>{copied ? 'Tersalin!' : 'Copy Kode Artikel'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('ts')}
                  className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-600 font-bold text-xs px-3 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
                  <span>.TS</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('json')}
                  className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-600 font-bold text-xs px-3 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
                  <span>.JSON</span>
                </button>
              </div>
              <pre className="bg-black text-[#F5FF25] border border-neutral-700 rounded-xl p-3 text-[11px] overflow-auto max-h-[380px] font-mono leading-relaxed">
                {jsonSnippet}
              </pre>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
