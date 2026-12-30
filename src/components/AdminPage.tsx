import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  BookOpen,
  Lock,
  LogOut,
  PenSquare,
  ShieldCheck,
  Sliders
} from 'lucide-react';
import { ArticleProductionManager } from './ArticleProductionManager';

interface AdminPageProps {
  isAdminLoggedIn: boolean;
  adminPasswordInput: string;
  adminLoginError: string;
  onPasswordChange: (value: string) => void;
  onLoginSubmit: (e: React.FormEvent) => void;
  onLogout: () => void;
  onOpenArticle: (slug: string) => void;
  onGoArticleList: () => void;
  onGoWriteArticle: () => void;
  onOpenSupabaseDrawer: (tab?: 'products' | 'clients' | 'faqs' | 'settings' | 'seo') => void;
  onOverridesChanged?: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  isAdminLoggedIn,
  adminPasswordInput,
  adminLoginError,
  onPasswordChange,
  onLoginSubmit,
  onLogout,
  onOpenArticle,
  onGoArticleList,
  onGoWriteArticle,
  onOpenSupabaseDrawer,
  onOverridesChanged
}) => {
  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-5 sm:px-8 animate-fadeIn">
      <Helmet>
        <title>Dashboard Admin (/admin) — bdgmerch</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {!isAdminLoggedIn ? (
        <div className="max-w-md mx-auto bg-white border-2 border-[#141414] rounded-3xl p-7 sm:p-8 shadow-[8px_8px_0px_#141414]">
          <div className="w-12 h-12 rounded-2xl bg-[#141414] text-[#F5FF25] flex items-center justify-center mb-4">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-black uppercase text-[#141414] mb-1">
            Login Admin bdgmerch
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-medium mb-6">
            Masuk untuk mengelola Catatan Produksi, Foto Asli artikel, Tulis Artikel, dan katalog.
          </p>

          <form onSubmit={onLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-page-password"
                className="block text-xs font-black uppercase text-[#141414] mb-1.5"
              >
                Password Admin
              </label>
              <input
                id="admin-page-password"
                type="password"
                value={adminPasswordInput}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="Masukkan password admin..."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-[#141414] bg-neutral-50 text-sm font-bold text-[#141414] focus:bg-white focus:outline-none"
                autoFocus
              />
            </div>

            {adminLoginError && (
              <p className="text-xs font-black text-red-700 bg-red-50 border border-red-300 rounded-xl px-3 py-2">
                {adminLoginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#F5FF25] text-[#141414] border-2 border-[#141414] shadow-[4px_4px_0px_#141414] hover:translate-y-0.5 hover:shadow-none transition-all font-black text-xs uppercase cursor-pointer"
            >
              Masuk ke Dashboard Admin
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Unified Admin Header */}
          <header className="bg-white border-2 border-[#141414] rounded-3xl p-5 sm:p-6 shadow-[6px_6px_0px_#141414] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 bg-[#141414] text-[#F5FF25] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dashboard Admin • noindex</span>
              </p>
              <h1 className="text-2xl sm:text-3xl font-black uppercase text-[#141414] leading-tight">
                Catatan Produksi &amp; Foto Asli
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 font-medium mt-1">
                Kelola catatan produksi, foto asli per artikel, penulisan artikel baru, dan panel katalog bdgmerch dari satu tempat.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onGoWriteArticle}
                className="px-3.5 py-2 rounded-xl bg-[#F5FF25] text-[#141414] border-2 border-[#141414] text-xs font-black uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-yellow-200"
              >
                <PenSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tulis Artikel</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenSupabaseDrawer('products')}
                className="px-3.5 py-2 rounded-xl bg-[#141414] text-white border-2 border-[#141414] text-xs font-black uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-neutral-800"
              >
                <Sliders className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
                <span>Produk / Klien / FAQ / SEO</span>
              </button>
              <button
                type="button"
                onClick={onGoArticleList}
                className="px-3.5 py-2 rounded-xl bg-neutral-100 text-[#141414] border-2 border-[#141414] text-xs font-black uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-neutral-200"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Lihat /artikel</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="px-3.5 py-2 rounded-xl bg-red-100 text-red-900 border-2 border-red-900 text-xs font-black uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-red-200"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          </header>

          {/* Main Production & Photo Manager */}
          <ArticleProductionManager
            onOpenArticle={onOpenArticle}
            onGoWriteArticle={onGoWriteArticle}
            onOverridesChanged={onOverridesChanged}
          />
        </div>
      )}
    </div>
  );
};
