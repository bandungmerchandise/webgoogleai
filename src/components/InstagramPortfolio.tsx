import React from 'react';
import {
  Instagram,
  ArrowRight,
  ExternalLink,
  Camera,
  Sparkles
} from 'lucide-react';
import { PortfolioItem } from '../types';

interface InstagramPortfolioProps {
  items?: PortfolioItem[];
  instagramHandle?: string;
  instagramUrl?: string;
}

export const InstagramPortfolio: React.FC<InstagramPortfolioProps> = ({
  instagramHandle = '@bdgmerch',
  instagramUrl = 'https://www.instagram.com/bdgmerch/',
}) => {
  return (
    <section id="instagram-portfolio-section" aria-labelledby="instagram-portfolio-heading" className="my-12 max-w-7xl mx-auto px-6 sm:px-10 relative">
      <div className="bg-white border-2 border-[#141414] rounded-3xl p-8 sm:p-14 shadow-[8px_8px_0px_#141414] text-center flex flex-col items-center justify-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black uppercase tracking-wider mb-4 border border-[#141414] shadow-[3px_3px_0px_#F5FF25]">
          <Camera className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
          <span>Dokumentasi Real Produksi Bandung</span>
        </div>

        {/* Main Title */}
        <h2 id="instagram-portfolio-heading" className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#141414] uppercase leading-tight max-w-4xl mb-6">
          Hasil Produksi Real & Portfolio Klien.
        </h2>

        {/* Instagram Profile Action Badge directly below title */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-instagram-portfolio-cta"
            className="inline-flex items-center gap-3.5 px-7 py-4 rounded-2xl bg-[#F5FF25] text-[#141414] border-2 border-[#141414] shadow-[5px_5px_0px_#141414] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] flex items-center justify-center text-white shadow-[2px_2px_0px_#141414] border border-[#141414] group-hover:scale-105 transition-transform">
              <Instagram className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-black text-[#141414] tracking-tight">
                  {instagramHandle}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#141414]" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-bold text-neutral-800 block">
                Lihat Portfolio & Update Produksi di Instagram @bdgmerch
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#141414] group-hover:translate-x-1 transition-transform ml-1" aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  );
};
