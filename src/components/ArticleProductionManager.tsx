import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  PenSquare,
  RotateCcw,
  Save,
  ShieldCheck,
  Upload
} from 'lucide-react';
import { ARTICLES, ArticleItem } from '../data/articles';
import {
  ArticleProductionOverridesMap,
  clearProductionOverrides,
  generateArticlesTsFile,
  getMergedArticles,
  loadProductionOverrides,
  saveProductionOverrides
} from '../lib/articleProductionStore';

type StatusFilter = 'all' | 'missing-photo' | 'complete';

interface ArticleProductionManagerProps {
  onOpenArticle: (slug: string) => void;
  onGoWriteArticle: () => void;
  onOverridesChanged?: () => void;
}

const DEFAULT_NOTE_TITLE = 'Catatan Produksi bdgmerch (Sejak 2012)';

export const ArticleProductionManager: React.FC<ArticleProductionManagerProps> = ({
  onOpenArticle,
  onGoWriteArticle,
  onOverridesChanged
}) => {
  const [overrides, setOverrides] = useState<ArticleProductionOverridesMap>(() =>
    loadProductionOverrides()
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedSlug, setSelectedSlug] = useState<string>(ARTICLES[0]?.slug || '');
  const [toast, setToast] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Per-slug temporary local file preview (in-memory only so localStorage stays tiny)
  const [localPreviews, setLocalPreviews] = useState<
    Record<string, { objectUrl: string; file: File; name: string }>
  >({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const localPreviewsRef = useRef(localPreviews);
  localPreviewsRef.current = localPreviews;

  useEffect(() => {
    return () => {
      Object.values(localPreviewsRef.current).forEach(
        (entry: { objectUrl: string; file: File; name: string }) => {
          URL.revokeObjectURL(entry.objectUrl);
        }
      );
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const mergedArticles = useMemo(() => getMergedArticles(overrides), [overrides]);

  const isArticleComplete = (a: ArticleItem) =>
    Boolean(a.productionNote.trim()) && Boolean(a.productionPhotoPlaceholder.imageUrl?.trim());

  const stats = useMemo(() => {
    const total = mergedArticles.length;
    const complete = mergedArticles.filter(isArticleComplete).length;
    const missingPhoto = mergedArticles.filter(
      (a) => !a.productionPhotoPlaceholder.imageUrl?.trim()
    ).length;
    return { total, complete, missingPhoto };
  }, [mergedArticles]);

  const filteredArticles = useMemo(() => {
    if (statusFilter === 'missing-photo') {
      return mergedArticles.filter((a) => !a.productionPhotoPlaceholder.imageUrl?.trim());
    }
    if (statusFilter === 'complete') {
      return mergedArticles.filter(isArticleComplete);
    }
    return mergedArticles;
  }, [mergedArticles, statusFilter]);

  const selectedArticle =
    mergedArticles.find((a) => a.slug === selectedSlug) ||
    filteredArticles[0] ||
    mergedArticles[0];

  // Editable draft fields synced to selectedArticle
  const [enabledDraft, setEnabledDraft] = useState(true);
  const [noteTitleDraft, setNoteTitleDraft] = useState(DEFAULT_NOTE_TITLE);
  const [noteDraft, setNoteDraft] = useState('');
  const [imageUrlDraft, setImageUrlDraft] = useState('');
  const [altDraft, setAltDraft] = useState('');
  const [captionDraft, setCaptionDraft] = useState('');

  useEffect(() => {
    if (!selectedArticle) return;
    setEnabledDraft(selectedArticle.productionNoteEnabled !== false);
    setNoteTitleDraft(selectedArticle.productionNoteTitle || DEFAULT_NOTE_TITLE);
    setNoteDraft(selectedArticle.productionNote || '');
    setImageUrlDraft(selectedArticle.productionPhotoPlaceholder.imageUrl || '');
    setAltDraft(selectedArticle.productionPhotoPlaceholder.alt || '');
    setCaptionDraft(selectedArticle.productionPhotoPlaceholder.caption || '');
  }, [selectedArticle?.slug, overrides]);

  const activeLocalPreview = selectedArticle ? localPreviews[selectedArticle.slug] : undefined;
  const recommendedPath = selectedArticle ? `/images/artikel/${selectedArticle.slug}.jpg` : '';
  const altHasBrand = /bdgmerch/i.test(altDraft);
  const altHasProductHint = useMemo(() => {
    if (!selectedArticle) return false;
    const words = `${selectedArticle.category} ${selectedArticle.relatedProduct}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3 && w !== 'dan' && w !== 'untuk' && w !== 'custom');
    const lowerAlt = altDraft.toLowerCase();
    return words.some((w) => lowerAlt.includes(w));
  }, [selectedArticle, altDraft]);

  const showMessage = (type: 'success' | 'info' | 'error', text: string) => {
    setToast({ type, text });
  };

  const handleSaveCurrent = () => {
    if (!selectedArticle) return;
    const nextOverrides: ArticleProductionOverridesMap = {
      ...overrides,
      [selectedArticle.slug]: {
        productionNoteEnabled: enabledDraft,
        productionNoteTitle: noteTitleDraft.trim() || DEFAULT_NOTE_TITLE,
        productionNote: noteDraft.trim(),
        imageUrl: imageUrlDraft.trim(),
        alt: altDraft.trim(),
        caption: captionDraft.trim()
      }
    };
    saveProductionOverrides(nextOverrides);
    setOverrides(nextOverrides);
    onOverridesChanged?.();
    showMessage(
      'success',
      `Perubahan "${selectedArticle.slug}" disimpan ke localStorage untuk preview langsung di browser ini.`
    );
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedArticle) return;
    if (!file.type.startsWith('image/')) {
      showMessage('error', 'Pilih file gambar yang valid (JPG, PNG, atau WebP).');
      return;
    }

    const prev = localPreviews[selectedArticle.slug];
    if (prev) URL.revokeObjectURL(prev.objectUrl);

    const objectUrl = URL.createObjectURL(file);
    setLocalPreviews((cur) => ({
      ...cur,
      [selectedArticle.slug]: { objectUrl, file, name: file.name }
    }));

    if (!imageUrlDraft.trim()) {
      setImageUrlDraft(recommendedPath);
    }
    showMessage(
      'info',
      `Preview gambar lokal siap! Klik "Download ${selectedArticle.slug}.jpg" lalu taruh ke public/images/artikel/.`
    );
    e.target.value = '';
  };

  const handleDownloadRenamedPhoto = async () => {
    if (!selectedArticle || !activeLocalPreview) return;
    const targetFileName = `${selectedArticle.slug}.jpg`;

    try {
      const { file, objectUrl } = activeLocalPreview;
      // Convert non-JPEG images to JPEG so extension .jpg always matches file format
      if (file.type === 'image/jpeg') {
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = targetFileName;
        a.click();
      } else {
        const img = new Image();
        img.src = objectUrl;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Gagal memuat gambar'));
        });
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 1200;
        canvas.height = img.naturalHeight || 800;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas tidak tersedia');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.9)
        );
        if (!blob) throw new Error('Gagal mengonversi gambar ke JPG');
        const dlUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = targetFileName;
        a.click();
        URL.revokeObjectURL(dlUrl);
      }

      if (!imageUrlDraft.trim()) {
        setImageUrlDraft(`/images/artikel/${targetFileName}`);
      }
      showMessage(
        'success',
        `File "${targetFileName}" diunduh. Simpan ke folder public/images/artikel/${targetFileName}.`
      );
    } catch {
      showMessage('error', 'Gagal mengunduh file gambar otomatis.');
    }
  };

  const buildArticlesWithUnsavedDraft = (): ArticleItem[] => {
    if (!selectedArticle) return mergedArticles;
    const mergedMap: ArticleProductionOverridesMap = {
      ...overrides,
      [selectedArticle.slug]: {
        productionNoteEnabled: enabledDraft,
        productionNoteTitle: noteTitleDraft.trim() || DEFAULT_NOTE_TITLE,
        productionNote: noteDraft.trim(),
        imageUrl: imageUrlDraft.trim(),
        alt: altDraft.trim(),
        caption: captionDraft.trim()
      }
    };
    return getMergedArticles(mergedMap);
  };

  const handleCopyArticlesTs = async () => {
    try {
      const code = generateArticlesTsFile(buildArticlesWithUnsavedDraft());
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
      showMessage(
        'success',
        'Kode lengkap src/data/articles.ts berhasil disalin ke clipboard!'
      );
    } catch {
      showMessage('error', 'Gagal menyalin kode. Silakan gunakan tombol Download articles.ts.');
    }
  };

  const handleDownloadArticlesTs = () => {
    const code = generateArticlesTsFile(buildArticlesWithUnsavedDraft());
    const blob = new Blob([code], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'articles.ts';
    a.click();
    URL.revokeObjectURL(url);
    showMessage(
      'success',
      'File articles.ts diunduh. Timpa src/data/articles.ts lalu push ke GitHub.'
    );
  };

  const handleResetToRepo = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    clearProductionOverrides();
    setOverrides({});
    Object.values(localPreviews).forEach(
      (entry: { objectUrl: string; file: File; name: string }) => {
        URL.revokeObjectURL(entry.objectUrl);
      }
    );
    setLocalPreviews({});
    setConfirmReset(false);
    onOverridesChanged?.();
    showMessage('info', 'Semua override lokal dihapus. Data kembali sesuai src/data/articles.ts.');
  };

  const previewImageSrc = activeLocalPreview?.objectUrl || imageUrlDraft.trim();

  return (
    <div className="space-y-5">
      {/* Top 2-step guide & Global Export Bar */}
      <div className="bg-[#141414] text-white border-2 border-[#141414] rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#F5FF25]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 bg-[#F5FF25] text-[#141414] text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kompatibel Vercel Statis • Tanpa Database</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-100 font-medium leading-relaxed">
              <strong className="text-[#F5FF25]">1.</strong> Taruh file foto ke{' '}
              <code className="bg-neutral-800 text-[#F5FF25] px-1.5 py-0.5 rounded text-[11px]">
                public/images/artikel/
              </code>{' '}
              &nbsp;•&nbsp; <strong className="text-[#F5FF25]">2.</strong> Tempel/timpa{' '}
              <code className="bg-neutral-800 text-[#F5FF25] px-1.5 py-0.5 rounded text-[11px]">
                src/data/articles.ts
              </code>{' '}
              lalu Push ke GitHub agar Vercel auto-deploy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGoWriteArticle}
              className="bg-white text-[#141414] hover:bg-[#F5FF25] border-2 border-white font-black text-[11px] uppercase px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <PenSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tulis Artikel Baru</span>
            </button>
            <button
              type="button"
              onClick={handleCopyArticlesTs}
              className="bg-[#F5FF25] text-[#141414] hover:bg-yellow-200 border-2 border-[#F5FF25] font-black text-[11px] uppercase px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {copiedCode ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedCode ? 'Tersalin!' : 'Copy Data articles.ts'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadArticlesTs}
              className="bg-neutral-800 hover:bg-neutral-700 text-white border-2 border-neutral-600 font-bold text-[11px] uppercase px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
              <span>Download articles.ts</span>
            </button>
            <button
              type="button"
              onClick={handleResetToRepo}
              className={`border-2 font-bold text-[11px] uppercase px-3 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                confirmReset
                  ? 'bg-red-500 text-white border-red-300'
                  : 'bg-transparent text-neutral-300 border-neutral-600 hover:border-red-400 hover:text-red-300'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{confirmReset ? 'Klik Lagi untuk Reset' : 'Reset ke Data Repo'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inline Toast */}
      {toast && (
        <div
          className={`px-4 py-2.5 rounded-xl border-2 border-[#141414] text-xs font-black flex items-center gap-2 ${
            toast.type === 'success'
              ? 'bg-[#F5FF25] text-[#141414]'
              : toast.type === 'error'
              ? 'bg-red-100 text-red-900'
              : 'bg-neutral-100 text-[#141414]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Article List & Quick Filters */}
        <div className="lg:col-span-5 bg-white border-2 border-[#141414] rounded-2xl p-4 shadow-[4px_4px_0px_#141414] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-black uppercase text-[#141414]">
              Daftar Artikel ({mergedArticles.length})
            </h3>
            {Object.keys(overrides).length > 0 && (
              <span className="text-[10px] font-black bg-[#F5FF25] text-[#141414] border border-[#141414] px-2 py-0.5 rounded-full">
                {Object.keys(overrides).length} Draft Lokal
              </span>
            )}
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1 rounded-full text-[11px] font-black border-2 border-[#141414] cursor-pointer transition-colors ${
                statusFilter === 'all'
                  ? 'bg-[#141414] text-[#F5FF25]'
                  : 'bg-white text-[#141414] hover:bg-neutral-100'
              }`}
            >
              Semua ({stats.total})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('missing-photo')}
              className={`px-3 py-1 rounded-full text-[11px] font-black border-2 border-[#141414] cursor-pointer transition-colors ${
                statusFilter === 'missing-photo'
                  ? 'bg-amber-300 text-[#141414]'
                  : 'bg-white text-[#141414] hover:bg-neutral-100'
              }`}
            >
              Belum Ada Foto ({stats.missingPhoto})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('complete')}
              className={`px-3 py-1 rounded-full text-[11px] font-black border-2 border-[#141414] cursor-pointer transition-colors ${
                statusFilter === 'complete'
                  ? 'bg-emerald-300 text-[#141414]'
                  : 'bg-white text-[#141414] hover:bg-neutral-100'
              }`}
            >
              Lengkap ({stats.complete})
            </button>
          </div>

          {/* Article Rows */}
          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {filteredArticles.length === 0 ? (
              <div className="p-6 text-center bg-neutral-50 border border-dashed border-[#141414]/40 rounded-xl text-xs font-bold text-neutral-600">
                Tidak ada artikel pada filter ini.
              </div>
            ) : (
              filteredArticles.map((article) => {
                const isSelected = selectedArticle?.slug === article.slug;
                const hasNote = Boolean(article.productionNote.trim());
                const hasPhoto = Boolean(article.productionPhotoPlaceholder.imageUrl?.trim());
                const hasLocalOverride = Boolean(overrides[article.slug]);

                return (
                  <button
                    key={article.slug}
                    type="button"
                    onClick={() => setSelectedSlug(article.slug)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? 'bg-[#141414] text-white border-[#141414] shadow-[3px_3px_0px_#F5FF25]'
                        : 'bg-neutral-50 text-[#141414] border-[#141414]/25 hover:border-[#141414]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${
                          isSelected
                            ? 'bg-[#F5FF25] text-[#141414] border-[#F5FF25]'
                            : 'bg-[#F5FF25] text-[#141414] border-[#141414]'
                        }`}
                      >
                        {article.category}
                      </span>
                      {hasLocalOverride && (
                        <span
                          className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            isSelected
                              ? 'bg-white/20 text-[#F5FF25]'
                              : 'bg-neutral-200 text-[#141414]'
                          }`}
                        >
                          Edited Lokal
                        </span>
                      )}
                      {article.productionNoteEnabled === false && (
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-neutral-400 text-white">
                          Disembunyikan
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-black leading-snug line-clamp-2">{article.title}</p>

                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${
                          hasNote
                            ? isSelected
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-emerald-100 text-emerald-800'
                            : isSelected
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {hasNote ? 'Catatan: Sudah Diisi' : 'Catatan: Kosong'}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${
                          hasPhoto
                            ? isSelected
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-emerald-100 text-emerald-800'
                            : isSelected
                            ? 'bg-amber-400/20 text-amber-300'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {hasPhoto ? 'Foto Asli Aktif' : 'Belum Ada Foto'}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Edit Panel */}
        <div className="lg:col-span-7 bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_#141414] space-y-4">
          {selectedArticle ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-neutral-200 pb-3">
                <div>
                  <span className="inline-block text-[10px] font-black uppercase bg-[#F5FF25] text-[#141414] border border-[#141414] px-2 py-0.5 rounded mb-1">
                    {selectedArticle.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-[#141414] leading-snug">
                    {selectedArticle.title}
                  </h3>
                  <p className="text-[11px] font-mono text-neutral-500 mt-0.5">
                    /artikel/{selectedArticle.slug}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArticle(selectedArticle.slug)}
                  className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-[#F5FF25] border-2 border-[#141414] text-[11px] font-black text-[#141414] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Preview Artikel</span>
                </button>
              </div>

              {/* Toggle Catatan Produksi */}
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-neutral-50 border-2 border-[#141414]/20 cursor-pointer">
                <div>
                  <span className="text-xs font-black text-[#141414] block">
                    Tampilkan Blok Catatan Produksi di Halaman Publik
                  </span>
                  <span className="text-[11px] text-neutral-600 font-medium block">
                    Jika nonaktif, seluruh kotak catatan &amp; foto disembunyikan di /artikel/{selectedArticle.slug}.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={enabledDraft}
                  onChange={(e) => setEnabledDraft(e.target.checked)}
                  className="w-5 h-5 accent-[#141414] cursor-pointer shrink-0"
                />
              </label>

              {/* Note Title */}
              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">
                  Judul Blok Catatan Produksi
                </label>
                <input
                  type="text"
                  value={noteTitleDraft}
                  onChange={(e) => setNoteTitleDraft(e.target.value)}
                  placeholder={DEFAULT_NOTE_TITLE}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-bold bg-neutral-50 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Note Body */}
              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">
                  Isi Teks Catatan Produksi bdgmerch
                </label>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Tulis tips produksi praktis berdasarkan pengalaman bdgmerch sejak 2012..."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none leading-relaxed"
                />
              </div>

              {/* Image URL + Local File Picker */}
              <div className="p-4 rounded-xl bg-neutral-50 border-2 border-[#141414]/20 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-black text-[#141414] inline-flex items-center gap-1.5">
                    <Camera className="w-4 h-4" aria-hidden="true" />
                    <span>Foto Asli Produksi</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setImageUrlDraft(recommendedPath)}
                    className="text-[10px] font-black text-[#141414] bg-[#F5FF25] border border-[#141414] px-2 py-0.5 rounded cursor-pointer hover:bg-yellow-200"
                  >
                    Pakai Path: {recommendedPath}
                  </button>
                </div>

                <input
                  type="text"
                  value={imageUrlDraft}
                  onChange={(e) => setImageUrlDraft(e.target.value)}
                  placeholder={`${recommendedPath} atau https://... (kosongkan jika belum ada foto)`}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-mono bg-white focus:outline-none"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFilePick}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl bg-[#141414] text-[#F5FF25] border-2 border-[#141414] text-[11px] font-black inline-flex items-center gap-1.5 cursor-pointer hover:bg-neutral-800"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pilih Foto dari Komputer (Live Preview)</span>
                  </button>

                  {activeLocalPreview && (
                    <button
                      type="button"
                      onClick={handleDownloadRenamedPhoto}
                      className="px-3.5 py-2 rounded-xl bg-[#F5FF25] text-[#141414] border-2 border-[#141414] text-[11px] font-black inline-flex items-center gap-1.5 cursor-pointer hover:bg-yellow-200"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download {selectedArticle.slug}.jpg</span>
                    </button>
                  )}
                </div>

                {/* Live Preview Box (Admin Only) */}
                {previewImageSrc ? (
                  <figure className="rounded-xl overflow-hidden border-2 border-[#141414] bg-white">
                    <img
                      src={previewImageSrc}
                      alt={altDraft || selectedArticle.title}
                      className="w-full h-48 sm:h-56 object-cover"
                    />
                    <figcaption className="px-3 py-2 text-[11px] font-bold text-neutral-600 bg-neutral-100 border-t border-[#141414]/20 flex items-center justify-between gap-2">
                      <span>{captionDraft.trim() || altDraft.trim() || 'Preview foto produksi'}</span>
                      {activeLocalPreview && (
                        <span className="text-[10px] font-mono bg-[#F5FF25] text-[#141414] px-1.5 py-0.5 rounded shrink-0">
                          File Lokal
                        </span>
                      )}
                    </figcaption>
                  </figure>
                ) : (
                  <p className="text-[11px] font-bold text-neutral-600 bg-white border border-dashed border-[#141414]/30 rounded-lg p-3">
                    Saat <code>imageUrl</code> kosong, halaman publik hanya menampilkan teks Catatan Produksi tanpa kotak placeholder kosong.
                  </p>
                )}
              </div>

              {/* Alt Text */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <label className="text-xs font-black text-[#141414]">
                    Alt Text Foto (wajib sebut nama produk + bdgmerch)
                  </label>
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      altHasBrand && altHasProductHint
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {altHasBrand && altHasProductHint
                      ? 'SEO Alt Bagus'
                      : 'Tambahkan nama produk & bdgmerch'}
                  </span>
                </div>
                <input
                  type="text"
                  value={altDraft}
                  onChange={(e) => setAltDraft(e.target.value)}
                  placeholder={`Foto asli ${selectedArticle.category} hasil produksi bdgmerch Bandung`}
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Caption */}
              <div>
                <label className="block text-xs font-black text-[#141414] mb-1">
                  Caption Foto (opsional, tampil di bawah foto asli)
                </label>
                <input
                  type="text"
                  value={captionDraft}
                  onChange={(e) => setCaptionDraft(e.target.value)}
                  placeholder="Kosongkan untuk memakai alt text sebagai caption."
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#141414] text-xs font-medium bg-neutral-50 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Save Action */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSaveCurrent}
                  className="bg-[#F5FF25] text-[#141414] border-2 border-[#141414] shadow-[4px_4px_0px_#141414] hover:translate-y-0.5 hover:shadow-none transition-all font-black text-xs uppercase px-5 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan Perubahan (Preview Lokal)</span>
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm font-bold text-neutral-600">Pilih salah satu artikel untuk diedit.</p>
          )}
        </div>
      </div>
    </div>
  );
};
