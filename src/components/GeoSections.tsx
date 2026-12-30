import React from 'react';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Video
} from 'lucide-react';
import {
  OFFICIAL_ENTITY,
  CORE_PRODUCTS_SPECS,
  CLIENT_TRUST_ITEMS
} from '../data/initialData';

interface CoreProductsSpecSectionProps {
  onSelectCategory: (categoryId: string) => void;
  getWhatsAppUrl: (message: string) => string;
}

export const GeoSummarySection: React.FC = () => (
  <section
    id="ringkasan-bdgmerch"
    aria-labelledby="ringkasan-bdgmerch-heading"
    className="max-w-7xl mx-auto px-6 sm:px-10 my-12"
  >
    <div className="bg-[#141414] text-white border-2 border-[#141414] rounded-3xl p-7 sm:p-10 shadow-[8px_8px_0px_#F5FF25]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-4xl">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5FF25] text-[#141414] text-xs font-black uppercase tracking-wider mb-4">
            Ringkasan Singkat
          </p>
          <h2
            id="ringkasan-bdgmerch-heading"
            className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mb-4"
          >
            Mengapa bdgmerch (Bandung Merchandise)?
          </h2>
          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-medium">
            <strong className="text-[#F5FF25]">bdgmerch (Bandung Merchandise)</strong> adalah vendor produksi dan pengiriman merchandise custom yang berdiri sejak <strong>2012 di Kota Bandung, Jawa Barat</strong>, melayani kebutuhan <strong>komunitas, event, kampus, dan korporasi</strong> dengan pengiriman ke <strong>seluruh Indonesia</strong>. Seluruh pemesanan dan konsultasi desain dilayani secara praktis melalui <strong>WhatsApp Business</strong> ({OFFICIAL_ENTITY.phoneDisplay}), dilengkapi <strong>garansi ganti baru 100%</strong>, serta dipercaya pelanggan dengan rating <strong>{OFFICIAL_ENTITY.ratingValue}/5.0 dari {OFFICIAL_ENTITY.reviewCount}+ ulasan terverifikasi di Google Maps</strong>.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-64">
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl p-4 text-center">
            <span className="block text-2xl font-black text-[#F5FF25]">2012</span>
            <span className="block text-[11px] font-bold text-neutral-300 mt-1">Berdiri di Bandung</span>
          </div>
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl p-4 text-center">
            <span className="block text-2xl font-black text-[#F5FF25]">{OFFICIAL_ENTITY.ratingValue}/5</span>
            <span className="block text-[11px] font-bold text-neutral-300 mt-1">{OFFICIAL_ENTITY.reviewCount}+ Ulasan Maps</span>
          </div>
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl p-4 text-center col-span-2 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F5FF25] shrink-0" aria-hidden="true" />
            <span className="text-xs font-black text-white uppercase">Garansi Ganti Baru 100%</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const CoreProductsSpecSection: React.FC<CoreProductsSpecSectionProps> = ({
  onSelectCategory,
  getWhatsAppUrl
}) => (
  <section
    id="produk-utama"
    aria-labelledby="produk-utama-heading"
    className="max-w-7xl mx-auto px-6 sm:px-10 my-14"
  >
    <div className="mb-8 max-w-3xl">
      <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black uppercase tracking-wider mb-3">
        Spesifikasi Produk Utama
      </p>
      <h2
        id="produk-utama-heading"
        className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#141414]"
      >
        4 Produk Utama bdgmerch
      </h2>
      <p className="text-neutral-700 text-sm sm:text-base font-medium mt-2">
        Ringkasan spesifikasi teknis produk merchandise custom unggulan yang diproduksi bdgmerch dari Bandung untuk pengiriman ke seluruh Indonesia.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {CORE_PRODUCTS_SPECS.map((product) => (
        <article
          key={product.id}
          id={product.id}
          className="bg-white border-2 border-[#141414] rounded-3xl overflow-hidden shadow-[6px_6px_0px_#141414] flex flex-col justify-between"
        >
          <div>
            <div className="aspect-[16/9] bg-[#141414] border-b-2 border-[#141414] overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-[#F5FF25] text-[#141414] px-2.5 py-1 rounded border border-[#141414] mb-3">
                {product.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#141414] leading-snug mb-2">
                {product.name}
              </h3>
              <p className="text-sm text-neutral-700 font-medium leading-relaxed mb-4">
                {product.summary}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-neutral-50 border border-[#141414]/20 rounded-2xl p-4">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="min-w-0">
                    <dt className="text-[10px] font-black uppercase tracking-wider text-neutral-500">
                      {spec.label}
                    </dt>
                    <dd className="text-xs sm:text-sm font-bold text-[#141414] mt-0.5">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="px-6 pb-6 flex flex-col sm:flex-row gap-2.5">
            <a
              href={getWhatsAppUrl(`Halo bdgmerch, saya ingin konsultasi dan tanya spesifikasi untuk produk ${product.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#F5FF25] text-[#141414] border-2 border-[#141414] rounded-xl py-2.5 px-4 text-xs font-black uppercase inline-flex items-center justify-center gap-2 shadow-[3px_3px_0px_#141414] hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tanya via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onSelectCategory(product.categoryFilter)}
              className="bg-[#141414] text-white border-2 border-[#141414] rounded-xl py-2.5 px-4 text-xs font-black uppercase inline-flex items-center justify-center gap-1.5 hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <span>Lihat Katalog</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F5FF25]" aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export const ClientTrustSection: React.FC = () => (
  <section
    id="klien"
    aria-labelledby="klien-heading"
    className="max-w-7xl mx-auto px-6 sm:px-10 my-14"
  >
    <div className="mb-8 max-w-3xl">
      <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black uppercase tracking-wider mb-3">
        Kepercayaan &amp; Klien
      </p>
      <h2
        id="klien-heading"
        className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#141414]"
      >
        Klien yang Pernah Dilayani
      </h2>
      <p className="text-neutral-700 text-sm sm:text-base font-medium mt-2">
        Dipercaya untuk kebutuhan merchandise custom event, aktivitas kampus, komunitas, dan agenda korporasi sejak 2012.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {CLIENT_TRUST_ITEMS.map((client) => (
        <article
          key={client.name}
          className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_#141414]"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-8 h-8 rounded-lg bg-[#141414] text-[#F5FF25] flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </span>
            <h3 className="text-base font-black text-[#141414] leading-tight">
              {client.name}
            </h3>
          </div>
          <p className="text-xs text-neutral-700 font-medium leading-relaxed">
            {client.context}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export const OrderAndServiceModelSection: React.FC<{
  getWhatsAppUrl: (message: string) => string;
}> = ({ getWhatsAppUrl }) => (
  <section
    id="cara-pesan"
    aria-labelledby="cara-pesan-heading"
    className="max-w-7xl mx-auto px-6 sm:px-10 my-14"
  >
    <div className="bg-white border-2 border-[#141414] rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_#141414]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: How to order */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black uppercase tracking-wider mb-3">
              Cara Pesan &amp; Konsultasi
            </p>
            <h2
              id="cara-pesan-heading"
              className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#141414]"
            >
              Alur Pemesanan Mudah via WhatsApp
            </h2>
          </div>

          <ol className="space-y-3 text-sm text-neutral-800">
            {[
              {
                step: '1',
                title: 'Pilih Produk & Spesifikasi',
                desc: 'Tentukan jenis merchandise (gelang karet PVC, gantungan kunci karet 3D, pin enamel logam, kaos custom, atau produk lain di katalog) beserta jumlah pesanan.'
              },
              {
                step: '2',
                title: 'Konsultasi Desain via WhatsApp Business',
                desc: 'Kirimkan logo/konsep ke WhatsApp 081312211161 atau email admin@bdgmerch.com. Anda juga bisa memanfaatkan Live Mockup Studio di website.'
              },
              {
                step: '3',
                title: 'Konfirmasi & Produksi',
                desc: 'Setelah detail desain, spesifikasi, dan jadwal disepakati, pesanan masuk tahap produksi (dilengkapi garansi ganti baru 100%).'
              },
              {
                step: '4',
                title: 'Pengiriman ke Seluruh Indonesia',
                desc: 'Produk dikirim dari Bandung ke alamat tujuan di seluruh Indonesia.'
              }
            ].map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-[#141414]/20"
              >
                <span className="w-7 h-7 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm font-black text-[#141414]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-700 font-medium mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: Official Service Model & Contact Card */}
        <aside className="lg:col-span-5 bg-[#141414] text-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_#F5FF25] space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5FF25] text-[#141414] text-[11px] font-black uppercase tracking-wider">
            <Video className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Aturan Model Layanan</span>
          </div>

          <p className="text-sm text-white font-semibold leading-relaxed">
            {OFFICIAL_ENTITY.serviceModelRule}
          </p>

          <div className="border-t border-neutral-700 pt-4 space-y-3 text-xs text-neutral-200">
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#F5FF25] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{OFFICIAL_ENTITY.fullAddress}</span>
            </p>
            <p className="flex items-start gap-2.5 leading-relaxed">
              <CalendarClock className="w-4 h-4 text-[#F5FF25] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{OFFICIAL_ENTITY.operatingHoursText}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#F5FF25] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${OFFICIAL_ENTITY.email}`}
                className="text-[#F5FF25] font-bold hover:underline"
              >
                {OFFICIAL_ENTITY.email}
              </a>
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href={getWhatsAppUrl('Halo bdgmerch, saya ingin konsultasi pesanan / membuat janji meeting atau visit.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#F5FF25] text-[#141414] font-black text-xs uppercase py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 hover:bg-yellow-200 transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp {OFFICIAL_ENTITY.phoneDisplay}</span>
            </a>
            <a
              href={OFFICIAL_ENTITY.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-neutral-900 text-white border border-neutral-700 font-bold text-xs py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 hover:border-[#F5FF25] hover:text-[#F5FF25] transition-colors"
            >
              <span>Buka Lokasi di Google Maps ({OFFICIAL_ENTITY.ratingValue}/5.0)</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  </section>
);
