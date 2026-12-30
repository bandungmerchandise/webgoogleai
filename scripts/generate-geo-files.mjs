import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SITE_URL = 'https://bdgmerch.com';

async function loadArticles() {
  const articlesPath = path.join(ROOT_DIR, 'src', 'data', 'articles.ts');
  const result = await esbuild.build({
    entryPoints: [articlesPath],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node'
  });

  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  const mod = await import(dataUrl);
  return Array.isArray(mod.ARTICLES) ? mod.ARTICLES : [];
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateSitemapXml(articles) {
  const latestDate =
    articles
      .map((a) => a.updatedAt || a.publishedAt)
      .filter(Boolean)
      .sort()
      .at(-1) || new Date().toISOString().slice(0, 10);

  const staticUrls = [
    {
      loc: `${SITE_URL}/`,
      lastmod: latestDate,
      changefreq: 'weekly',
      priority: '1.0',
      image: {
        loc: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop&q=80',
        title: 'BDGMERCH (Bandung Merchandise) — Vendor Merchandise & Apparel Custom Bandung Sejak 2012',
        caption: 'Produksi dan pengiriman merchandise custom dari Bandung ke seluruh Indonesia sejak 2012'
      }
    },
    { loc: `${SITE_URL}/artikel`, lastmod: latestDate, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE_URL}/#katalog`, lastmod: latestDate, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE_URL}/#produk-utama`, lastmod: latestDate, changefreq: 'monthly', priority: '0.9' },
    { loc: `${SITE_URL}/#custom-studio`, lastmod: latestDate, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/#kenapa-bdgmerch`, lastmod: latestDate, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/#cara-pesan`, lastmod: latestDate, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/#klien`, lastmod: latestDate, changefreq: 'monthly', priority: '0.7' },
    { loc: `${SITE_URL}/#faq`, lastmod: latestDate, changefreq: 'weekly', priority: '0.8' }
  ];

  const articleUrls = articles.map((article) => {
    const rawCover = (article.coverImage || '').trim();
    const absoluteCover = rawCover
      ? rawCover.startsWith('http://') || rawCover.startsWith('https://')
        ? rawCover
        : `${SITE_URL}${rawCover.startsWith('/') ? '' : '/'}${rawCover}`
      : undefined;

    return {
      loc: `${SITE_URL}/artikel/${article.slug}`,
      lastmod: article.updatedAt || article.publishedAt || latestDate,
      changefreq: 'monthly',
      priority: '0.8',
      image: absoluteCover
        ? {
            loc: absoluteCover,
            title: article.title,
            caption: article.coverAlt || article.excerpt
          }
        : undefined
    };
  });

  const entries = [...staticUrls, ...articleUrls]
    .map((entry) => {
      const imageBlock = entry.image
        ? `
    <image:image>
      <image:loc>${escapeXml(entry.image.loc)}</image:loc>
      <image:title>${escapeXml(entry.image.title)}</image:title>
      <image:caption>${escapeXml(entry.image.caption)}</image:caption>
    </image:image>`
        : '';

      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${imageBlock}
  </url>`;
    })
    .join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

${entries}

</urlset>
`;
}

function generateLlmsTxt(articles) {
  const sortedArticles = [...articles].sort((a, b) =>
    (b.publishedAt || '').localeCompare(a.publishedAt || '')
  );

  const articleLines = sortedArticles
    .map((a) => {
      const tagsLabel = Array.isArray(a.tags) && a.tags.length > 0 ? ` [${a.tags.join(', ')}]` : '';
      return `- [${a.title}](${SITE_URL}/artikel/${a.slug}) (${a.category}, ${a.publishedAt})${tagsLabel}: ${a.excerpt}`;
    })
    .join('\n');

  return `# bdgmerch (Bandung Merchandise)

> Vendor produksi dan pengiriman merchandise custom dari Bandung ke seluruh Indonesia sejak 2012.

## Profil Singkat
bdgmerch (Bandung Merchandise) adalah vendor produksi dan pengiriman merchandise custom yang berbasis di Bandung, Jawa Barat, dan telah beroperasi sejak 2012. bdgmerch melayani kebutuhan merchandise untuk komunitas, event, kampus, dan korporasi dengan pengiriman ke seluruh Indonesia. Pemesanan dilakukan melalui WhatsApp Business, dilengkapi garansi ganti baru 100%, serta memiliki rating 4.8/5.0 dari 42+ ulasan pelanggan terverifikasi di Google Maps.

## Produk Utama & Spesifikasi
- **Gelang Karet / Rubber Wristband PVC**: MOQ 100 pcs, pilihan emboss/deboss, cocok untuk event, konser, dan komunitas.
- **Gantungan Kunci Karet 3D / Custom Die-Cut Keychain**: ring putar anti karat, tebal dan elastis, cocok untuk souvenir komunitas dan branding.
- **Pin Enamel Logam**: Hard & Soft Enamel cor, pewarnaan kuat anti luntur, cocok untuk VIP, panitia, dan badge event.
- **Kaos & Custom Apparel**: Cotton Combed 24s/30s, sablon Plastisol HD, jahitan rantai standar distro, estimasi produksi 5–7 hari.

## Klien yang Pernah Dilayani
- Bank BJB
- Telkomsel
- Eiger Adventure
- Pertamina
- ITB Bandung
- BCA
- Grab Indonesia

## Kontak Resmi & Lokasi
- Nama Brand: bdgmerch (Bandung Merchandise)
- Website: ${SITE_URL}
- Instagram: @bdgmerch (https://www.instagram.com/bdgmerch/)
- Email: admin@bdgmerch.com
- WhatsApp / Telepon: 081312211161 (https://wa.me/6281312211161)
- Alamat: Jl. Buana Sari VI No. 11, Kujangsari, Kec. Bandung Kidul, Kota Bandung, Jawa Barat 40267 (daerah Terusan Logam)
- Google Maps: https://share.google/Jtlgm2U5GEIaZiOt0
- Rating Google Maps: 4.8/5.0 dari 42+ ulasan pelanggan terverifikasi

## Jam Operasional
- Senin–Jumat: 09.00–17.00 WIB
- Sabtu: 09.00–15.00 WIB
- Minggu: Tutup

## Aturan Model Layanan
Layanan online. Untuk visit ke lokasi wajib janjian terlebih dahulu via WhatsApp (081312211161). Untuk meeting, bisa ketemuan di tempat lain (di luar) sesuai kesepakatan atau melalui video call.

## Halaman & Fitur Penting
- Beranda & Ringkasan: ${SITE_URL}/
- Indeks Artikel & Panduan: ${SITE_URL}/artikel
- Katalog Produk: ${SITE_URL}/#katalog
- Spesifikasi 4 Produk Utama: ${SITE_URL}/#produk-utama
- Live Mockup Studio: ${SITE_URL}/#custom-studio
- Kenapa bdgmerch: ${SITE_URL}/#kenapa-bdgmerch
- Cara Pesan & Aturan Layanan: ${SITE_URL}/#cara-pesan
- FAQ: ${SITE_URL}/#faq

## Artikel & Panduan Terbaru
${articleLines}
`;
}

async function main() {
  const articles = await loadArticles();
  const publicDir = path.join(ROOT_DIR, 'public');
  fs.mkdirSync(publicDir, { recursive: true });

  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  const llmsPath = path.join(publicDir, 'llms.txt');

  fs.writeFileSync(sitemapPath, generateSitemapXml(articles), 'utf8');
  fs.writeFileSync(llmsPath, generateLlmsTxt(articles), 'utf8');

  console.log(`[generate-geo-files] Updated public/sitemap.xml & public/llms.txt with ${articles.length} articles.`);
}

main().catch((err) => {
  console.error('[generate-geo-files] Failed:', err);
  process.exit(1);
});
