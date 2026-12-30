import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Camera,
  ChevronDown,
  Clock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Tag
} from 'lucide-react';
import {
  ArticleItem,
  formatIndonesianDate,
  getRelatedArticles
} from '../data/articles';
import { OFFICIAL_ENTITY } from '../data/initialData';
import { ArticleCoverCard } from './ArticleCoverCard';

interface ArticleDetailPageProps {
  article: ArticleItem;
  onGoHome: () => void;
  onGoList: () => void;
  onOpenArticle: (slug: string) => void;
  onOpenCatalog: (categoryId: string) => void;
  getWhatsAppUrl: (message: string) => string;
  isPreview?: boolean;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onGoHome,
  onGoList,
  onOpenArticle,
  onOpenCatalog,
  getWhatsAppUrl,
  isPreview = false
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const related = isPreview ? [] : getRelatedArticles(article, 3);
  const canonicalUrl = `${OFFICIAL_ENTITY.websiteUrl}/artikel/${article.slug}`;
  const rawCover = (article.coverImage || '').trim();
  const absoluteCoverImage = rawCover
    ? rawCover.startsWith('http://') || rawCover.startsWith('https://')
      ? rawCover
      : `${OFFICIAL_ENTITY.websiteUrl}${rawCover.startsWith('/') ? '' : '/'}${rawCover}`
    : undefined;

  const articleSchema = {
    '@type': ['Article', 'BlogPosting'],
    '@id': `${canonicalUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    },
    headline: article.title,
    description: article.excerpt,
    ...(absoluteCoverImage ? { image: absoluteCoverImage } : {}),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: 'id-ID',
    articleSection: article.category,
    ...(article.tags && article.tags.length > 0 ? { keywords: article.tags.join(', ') } : {}),
    author: {
      '@type': 'Organization',
      name: OFFICIAL_ENTITY.brandFullName,
      url: OFFICIAL_ENTITY.websiteUrl
    },
    publisher: {
      '@type': 'Organization',
      name: OFFICIAL_ENTITY.brandFullName,
      url: OFFICIAL_ENTITY.websiteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${OFFICIAL_ENTITY.websiteUrl}/logo.png`
      }
    }
  };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${OFFICIAL_ENTITY.websiteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${OFFICIAL_ENTITY.websiteUrl}/artikel` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
    ]
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: article.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer
            }
          }))
        }
      : null;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]
  };

  return (
    <div className="py-10 sm:py-14 max-w-4xl mx-auto px-5 sm:px-8 animate-fadeIn">
      {!isPreview && (
        <Helmet>
          <html lang="id" />
          <title>{`${article.title} — bdgmerch`}</title>
          <meta name="description" content={article.excerpt} />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href={canonicalUrl} />
          <meta property="og:type" content="article" />
          <meta property="og:locale" content="id_ID" />
          <meta property="og:site_name" content={OFFICIAL_ENTITY.brandFullName} />
          <meta property="og:title" content={article.title} />
          <meta property="og:description" content={article.excerpt} />
          <meta property="og:url" content={canonicalUrl} />
          {absoluteCoverImage && <meta property="og:image" content={absoluteCoverImage} />}
          {absoluteCoverImage && <meta property="og:image:alt" content={article.coverAlt} />}
          <meta name="twitter:card" content={absoluteCoverImage ? 'summary_large_image' : 'summary'} />
          <meta name="twitter:site" content={OFFICIAL_ENTITY.instagramHandle} />
          <meta name="twitter:title" content={article.title} />
          <meta name="twitter:description" content={article.excerpt} />
          {absoluteCoverImage && <meta name="twitter:image" content={absoluteCoverImage} />}
          <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        </Helmet>
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-neutral-600 mb-6 flex flex-wrap items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            if (!isPreview) {
              e.preventDefault();
              onGoHome();
            }
          }}
          className="hover:text-[#141414] hover:underline"
        >
          Beranda
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/artikel"
          onClick={(e) => {
            if (!isPreview) {
              e.preventDefault();
              onGoList();
            }
          }}
          className="hover:text-[#141414] hover:underline"
        >
          Artikel
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#141414] font-black">{article.title}</span>
      </nav>

      <article className="bg-white border-2 border-[#141414] rounded-3xl overflow-hidden shadow-[8px_8px_0px_#141414]">
        {/* Header */}
        <header className="p-6 sm:p-10 pb-5">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-[11px] font-black uppercase tracking-wider bg-[#F5FF25] text-[#141414] px-3 py-1 rounded-full border-2 border-[#141414]">
              {article.category}
            </span>
            {article.tags?.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-bold bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-full border border-[#141414]/25"
              >
                {tag}
              </span>
            ))}
            {article.relatedProduct && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-neutral-100 text-[#141414] px-3 py-1 rounded-full border border-[#141414]/30">
                <Tag className="w-3 h-3" aria-hidden="true" />
                {article.relatedProduct}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#141414] leading-tight tracking-tight mb-4">
            {article.title}
          </h1>

          {/* Blok 6 metadata: Tanggal Terbit & Tanggal Update selalu ditampilkan */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-neutral-600">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Terbit:{' '}
                <time dateTime={article.publishedAt}>
                  {formatIndonesianDate(article.publishedAt)}
                </time>
              </span>
            </span>
            <span>
              Diperbarui:{' '}
              <time dateTime={article.updatedAt || article.publishedAt}>
                {formatIndonesianDate(article.updatedAt || article.publishedAt)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </header>

        {/* BLOK 1: TL;DR / Jawaban Instan (40–60 kata) LANGSUNG di bawah H1 */}
        <div className="px-6 sm:px-10 mb-6">
          <section
            aria-label="TL;DR Jawaban Instan"
            className="bg-[#141414] text-white rounded-2xl p-5 sm:p-6 border-2 border-[#141414] shadow-[4px_4px_0px_#F5FF25]"
          >
            <p className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#141414] bg-[#F5FF25] px-2.5 py-0.5 rounded-full mb-3">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>Ringkasan Cepat (TL;DR)</span>
            </p>
            <p className="text-sm sm:text-base text-neutral-100 font-medium leading-relaxed">
              {article.tldr}
            </p>
          </section>
        </div>

        {/* Cover Graphic Card / Real Production Photo */}
        <div className="px-6 sm:px-10 mb-8">
          <figure className="aspect-[16/9] rounded-2xl overflow-hidden border-2 border-[#141414] bg-[#141414]">
            <ArticleCoverCard
              title={article.title}
              coverTitle={article.coverTitle}
              category={article.category}
              coverImage={article.coverImage}
              coverAlt={article.coverAlt || `${article.category} — ${article.title} oleh bdgmerch Bandung`}
              tags={article.tags}
              variant="hero"
              loading="eager"
            />
          </figure>
        </div>

        <div className="px-6 sm:px-10 pb-8 sm:pb-10 space-y-8">
          {/* BLOK 2 & 3: Tabel spesifikasi + H2 pertanyaan nyata calon pembeli */}
          {article.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#141414] leading-snug border-b-2 border-[#F5FF25] pb-2">
                {section.heading}
              </h2>

              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base text-neutral-800 font-medium leading-relaxed"
                >
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-neutral-800 font-medium">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              {section.table && section.table.headers.length > 0 && (
                <div className="overflow-x-auto rounded-2xl border-2 border-[#141414] my-4">
                  <table className="w-full text-left border-collapse min-w-[520px]">
                    {section.table.caption && (
                      <caption className="text-left text-xs font-black uppercase tracking-wider bg-neutral-100 text-[#141414] px-4 py-2.5 border-b border-[#141414]/20">
                        {section.table.caption}
                      </caption>
                    )}
                    <thead>
                      <tr className="bg-[#141414] text-[#F5FF25]">
                        {section.table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            scope="col"
                            className="py-3 px-4 text-xs font-black uppercase tracking-wider border-r border-neutral-700 last:border-r-0"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-neutral-50'}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-3 px-4 align-top leading-relaxed ${
                                cIdx === 0 ? 'font-bold text-[#141414]' : 'font-medium text-neutral-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {/* BLOK 4: Catatan Produksi bdgmerch (sejak 2012) + Placeholder Foto Asli */}
          <section
            aria-labelledby="catatan-produksi-heading"
            className="bg-[#F5FF25]/25 border-2 border-[#141414] rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#141414] text-[#F5FF25] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2
                id="catatan-produksi-heading"
                className="text-lg sm:text-xl font-black text-[#141414]"
              >
                Catatan Produksi bdgmerch (Sejak 2012)
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#141414] font-medium leading-relaxed">
              {article.productionNote}
            </p>

            {/* Foto asli atau placeholder ber-alt deskriptif */}
            <figure className="rounded-xl overflow-hidden border-2 border-dashed border-[#141414] bg-white">
              {article.productionPhotoPlaceholder.imageUrl ? (
                <img
                  src={article.productionPhotoPlaceholder.imageUrl}
                  alt={article.productionPhotoPlaceholder.alt}
                  loading="lazy"
                  className="w-full h-56 sm:h-72 object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={article.productionPhotoPlaceholder.alt}
                  className="p-6 text-center flex flex-col items-center justify-center gap-2 bg-neutral-50"
                >
                  <Camera className="w-7 h-7 text-[#141414]" aria-hidden="true" />
                  <span className="text-xs font-black uppercase text-[#141414]">
                    Slot Foto Asli Produksi
                  </span>
                  <span className="text-xs text-neutral-700 font-medium max-w-md">
                    {article.productionPhotoPlaceholder.label}
                  </span>
                  <span className="text-[11px] text-neutral-500 font-mono">
                    alt: &ldquo;{article.productionPhotoPlaceholder.alt}&rdquo;
                  </span>
                </div>
              )}
              <figcaption className="px-4 py-2 text-[11px] font-bold text-neutral-600 bg-neutral-100 border-t border-[#141414]/20">
                {article.productionPhotoPlaceholder.alt}
              </figcaption>
            </figure>
          </section>

          {/* BLOK 6: Minimal 3 FAQ singkat (selalu berada di DOM untuk AI/crawler) */}
          {article.faqs && article.faqs.length > 0 && (
            <section aria-labelledby="article-faq-heading" className="space-y-3 pt-2">
              <h2
                id="article-faq-heading"
                className="text-xl sm:text-2xl font-black text-[#141414] border-b-2 border-[#F5FF25] pb-2"
              >
                Pertanyaan Umum Seputar Topik Ini
              </h2>
              <div className="space-y-3">
                {article.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="border-2 border-[#141414] rounded-2xl overflow-hidden bg-neutral-50"
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full p-4 text-left text-sm font-black text-[#141414] flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </h3>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-90'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-4 pb-4 pt-2 text-xs sm:text-sm text-neutral-700 font-medium leading-relaxed border-t border-neutral-200 bg-white m-0">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* BLOK 5: Tautan internal katalog/produk + ringkasan layanan resmi */}
          <aside className="bg-[#141414] text-white rounded-2xl p-6 sm:p-8 border-2 border-[#141414] shadow-[5px_5px_0px_#F5FF25]">
            <h2 className="text-xl sm:text-2xl font-black text-[#F5FF25] uppercase mb-2">
              Lihat Produk &amp; Konsultasi {article.relatedProduct || 'Merchandise Custom'}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-200 font-medium leading-relaxed mb-3">
              Jelajahi spesifikasi di katalog produk bdgmerch atau hubungi WhatsApp Business {OFFICIAL_ENTITY.phoneDisplay} ({OFFICIAL_ENTITY.email}).
            </p>
            <p className="text-xs text-neutral-300 font-medium leading-relaxed bg-neutral-900 border border-neutral-700 rounded-xl p-3 mb-5">
              <strong className="text-[#F5FF25]">Layanan Resmi:</strong> {OFFICIAL_ENTITY.serviceModelRule}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(`Halo bdgmerch, saya membaca artikel "${article.title}" dan ingin konsultasi pesanan.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F5FF25] text-[#141414] font-black text-xs uppercase px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-yellow-200 transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Chat WhatsApp {OFFICIAL_ENTITY.phoneDisplay}</span>
              </a>
              <a
                href="/#katalog"
                onClick={(e) => {
                  if (!isPreview) {
                    e.preventDefault();
                    onOpenCatalog(article.relatedCatalogCategory || 'all');
                  }
                }}
                className="bg-white text-[#141414] font-black text-xs uppercase px-5 py-3 rounded-full inline-flex items-center gap-1.5 hover:bg-[#F5FF25] transition-colors"
              >
                <span>Buka Katalog {article.relatedProduct || 'Produk'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              {!isPreview && (
                <button
                  type="button"
                  onClick={onGoList}
                  className="bg-transparent text-white border-2 border-neutral-600 hover:border-[#F5FF25] hover:text-[#F5FF25] font-bold text-xs px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Semua Artikel</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      </article>

      {/* Related Articles */}
      {!isPreview && related.length > 0 && (
        <section aria-labelledby="related-articles-heading" className="mt-12">
          <h2
            id="related-articles-heading"
            className="text-2xl font-black uppercase text-[#141414] mb-5"
          >
            Artikel Terkait
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <article
                key={item.slug}
                className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_#141414] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-black uppercase bg-[#F5FF25] text-[#141414] px-2 py-0.5 rounded border border-[#141414] mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-[#141414] leading-snug mb-2">
                    <a
                      href={`/artikel/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenArticle(item.slug);
                      }}
                      className="hover:underline"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className="text-xs text-neutral-600 font-medium leading-relaxed mb-4">
                    {item.excerpt}
                  </p>
                </div>
                <a
                  href={`/artikel/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenArticle(item.slug);
                  }}
                  className="text-xs font-black text-[#141414] inline-flex items-center gap-1 hover:underline"
                >
                  <span>Baca selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
