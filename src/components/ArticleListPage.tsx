import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, BookOpen, Calendar, Clock, Search } from 'lucide-react';
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  ArticleCategory,
  formatIndonesianDate
} from '../data/articles';
import { OFFICIAL_ENTITY } from '../data/initialData';
import { ArticleCoverCard } from './ArticleCoverCard';

interface ArticleListPageProps {
  onOpenArticle: (slug: string) => void;
  onGoHome: () => void;
}

export const ArticleListPage: React.FC<ArticleListPageProps> = ({
  onOpenArticle,
  onGoHome
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ArticleCategory>('all');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...ARTICLES]
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .filter((article) => {
        const matchesCategory =
          selectedCategory === 'all' || article.category === selectedCategory;
        const matchesSearch =
          !q ||
          article.title.toLowerCase().includes(q) ||
          article.excerpt.toLowerCase().includes(q) ||
          article.tldr.toLowerCase().includes(q) ||
          article.category.toLowerCase().includes(q) ||
          (article.tags || []).some((tag) => tag.toLowerCase().includes(q));
        return matchesCategory && matchesSearch;
      });
  }, [searchQuery, selectedCategory]);

  const pageTitle = 'Artikel & Panduan Merchandise Custom — bdgmerch (Bandung Merchandise)';
  const pageDescription =
    'Panduan seputar Gelang Karet, Gantungan Kunci Karet, Pin Enamel, Kaos & Apparel, serta Event & Korporasi dari bdgmerch (Bandung Merchandise) sejak 2012.';
  const canonicalUrl = `${OFFICIAL_ENTITY.websiteUrl}/artikel`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#collection`,
        url: canonicalUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: 'id-ID',
        publisher: {
          '@type': 'Organization',
          name: OFFICIAL_ENTITY.brandFullName,
          url: OFFICIAL_ENTITY.websiteUrl
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${OFFICIAL_ENTITY.websiteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Artikel', item: canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-5 sm:px-10 animate-fadeIn">
      <Helmet>
        <html lang="id" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:site_name" content={OFFICIAL_ENTITY.brandFullName} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={OFFICIAL_ENTITY.instagramHandle} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-neutral-600 mb-6 flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="hover:text-[#141414] hover:underline"
        >
          Beranda
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#141414] font-black">Artikel</span>
      </nav>

      {/* Header */}
      <header className="mb-10 max-w-3xl">
        <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Artikel &amp; Panduan</span>
        </p>
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#141414] leading-tight">
          Artikel &amp; Panduan Merchandise Custom
        </h1>
        <p className="text-neutral-700 text-sm sm:text-base font-medium mt-3 leading-relaxed">
          Referensi faktual seputar Gelang Karet, Gantungan Kunci Karet, Pin Enamel, Kaos &amp; Apparel, serta pengadaan merchandise Event &amp; Korporasi dari bdgmerch (Bandung Merchandise).
        </p>
      </header>

      {/* Search & Filter */}
      <section aria-label="Pencarian dan filter artikel" className="bg-white border-2 border-[#141414] rounded-2xl p-4 sm:p-5 shadow-[5px_5px_0px_#141414] mb-10 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari artikel (mis: emboss, enamel, combed 24s, gathering)..."
            aria-label="Cari artikel"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-[#141414] bg-neutral-50 text-sm font-semibold text-[#141414] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-black border-2 border-[#141414] transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#141414] text-[#F5FF25]'
                : 'bg-white text-[#141414] hover:bg-neutral-100'
            }`}
          >
            Semua ({ARTICLES.length})
          </button>
          {ARTICLE_CATEGORIES.map((category) => {
            const count = ARTICLES.filter((a) => a.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-black border-2 border-[#141414] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F5FF25] text-[#141414]'
                    : 'bg-white text-[#141414] hover:bg-neutral-100'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Cards Grid */}
      {filteredArticles.length === 0 ? (
        <div className="bg-white border-2 border-[#141414] rounded-2xl p-10 text-center">
          <p className="text-base font-black text-[#141414] mb-1">
            Artikel tidak ditemukan.
          </p>
          <p className="text-sm text-neutral-600 font-medium mb-4">
            Coba kata kunci lain atau pilih kategori Semua.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="bg-[#F5FF25] text-[#141414] border-2 border-[#141414] rounded-full px-5 py-2 text-xs font-black cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-white border-2 border-[#141414] rounded-3xl overflow-hidden shadow-[6px_6px_0px_#141414] flex flex-col justify-between group"
            >
              <div>
                <a
                  href={`/artikel/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenArticle(article.slug);
                  }}
                  className="block aspect-[16/10] bg-[#141414] border-b-2 border-[#141414] overflow-hidden"
                >
                  <ArticleCoverCard
                    title={article.title}
                    coverTitle={article.coverTitle}
                    category={article.category}
                    coverImage={article.coverImage}
                    coverAlt={article.coverAlt}
                    tags={article.tags}
                    variant="card"
                    loading="lazy"
                    className="group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </a>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-[#F5FF25] text-[#141414] px-2.5 py-0.5 rounded border border-[#141414]">
                      {article.category}
                    </span>
                    {article.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded border border-[#141414]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-[#141414] leading-snug mb-2">
                    <a
                      href={`/artikel/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenArticle(article.slug);
                      }}
                      className="hover:underline decoration-2 underline-offset-2"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-700 font-medium leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-neutral-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <time dateTime={article.publishedAt}>
                        {formatIndonesianDate(article.publishedAt)}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <a
                  href={`/artikel/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenArticle(article.slug);
                  }}
                  className="w-full bg-[#141414] text-white font-black text-xs uppercase py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
                >
                  <span>Baca Artikel</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
