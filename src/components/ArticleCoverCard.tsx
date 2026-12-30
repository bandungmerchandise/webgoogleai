import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ArticleCategory } from '../data/articles';

interface ArticleCoverCardProps {
  title: string;
  coverTitle?: string;
  category: ArticleCategory;
  coverImage?: string;
  coverAlt: string;
  tags?: string[];
  variant?: 'card' | 'hero';
  loading?: 'lazy' | 'eager';
  className?: string;
}

export const ArticleCoverCard: React.FC<ArticleCoverCardProps> = ({
  title,
  coverTitle,
  category,
  coverImage,
  coverAlt,
  tags,
  variant = 'card',
  loading = 'lazy',
  className = ''
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [coverImage]);

  const trimmedSrc = (coverImage || '').trim();
  const hasValidImage = Boolean(trimmedSrc) && !imageError;
  const displayTitle = (coverTitle || title || 'Panduan Merchandise Custom').trim();
  const isHero = variant === 'hero';
  const primaryTag = tags && tags.length > 0 ? tags[0] : undefined;

  if (hasValidImage) {
    return (
      <img
        src={trimmedSrc}
        alt={coverAlt}
        loading={loading}
        onError={() => setImageError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={coverAlt}
      className={`relative w-full h-full bg-[#141414] text-white overflow-hidden flex flex-col justify-between select-none ${
        isHero ? 'p-6 sm:p-10' : 'p-5'
      } ${className}`}
    >
      {/* Subtle geometric grid & accent bars using brand #141414 & #F5FF25 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F5FF25 1px, transparent 1px), linear-gradient(to bottom, #F5FF25 1px, transparent 1px)',
          backgroundSize: isHero ? '36px 36px' : '26px 26px'
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 rounded-full bg-[#F5FF25]/15 blur-2xl ${
          isHero ? 'w-56 h-56' : 'w-36 h-36'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-[#F5FF25]"
      />

      {/* Top row: Category + optional first tag */}
      <div className="relative z-10 flex items-center justify-between gap-2 pl-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-block bg-[#F5FF25] text-[#141414] font-black uppercase tracking-wider rounded border border-[#141414] ${
              isHero ? 'text-xs px-3 py-1' : 'text-[10px] px-2.5 py-0.5'
            }`}
          >
            {category}
          </span>
          {primaryTag && (
            <span
              className={`inline-block bg-white/10 text-[#F5FF25] font-bold uppercase tracking-wider rounded border border-[#F5FF25]/35 ${
                isHero ? 'text-[11px] px-2.5 py-1' : 'text-[9px] px-2 py-0.5'
              }`}
            >
              {primaryTag}
            </span>
          )}
        </div>
        <span
          aria-hidden="true"
          className={`shrink-0 rounded-full border border-[#F5FF25]/40 text-[#F5FF25] flex items-center justify-center ${
            isHero ? 'w-9 h-9' : 'w-7 h-7'
          }`}
        >
          <ArrowUpRight className={isHero ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
        </span>
      </div>

      {/* Center: Typographic short title */}
      <div className="relative z-10 pl-2 my-auto py-3">
        <p
          className={`font-black uppercase tracking-tight leading-[1.05] text-white ${
            isHero
              ? 'text-2xl sm:text-4xl lg:text-[42px] max-w-2xl'
              : 'text-lg sm:text-xl line-clamp-3'
          }`}
        >
          {displayTitle}
        </p>
        <div
          aria-hidden="true"
          className={`bg-[#F5FF25] mt-3 ${isHero ? 'h-1.5 w-24' : 'h-1 w-14'}`}
        />
      </div>

      {/* Bottom row: Brand stamp */}
      <div className="relative z-10 flex items-center justify-between gap-2 pl-2 pt-2 border-t border-white/15">
        <span
          className={`font-black tracking-tight text-white uppercase ${
            isHero ? 'text-xs sm:text-sm' : 'text-[11px]'
          }`}
        >
          bdg<span className="text-[#F5FF25]">merch</span>
          <span className="text-neutral-400 font-bold normal-case ml-1.5">
            • Bandung Merchandise
          </span>
        </span>
        <span
          className={`font-mono font-bold text-[#F5FF25]/90 uppercase ${
            isHero ? 'text-xs' : 'text-[10px]'
          }`}
        >
          Est. 2012
        </span>
      </div>
    </div>
  );
};
