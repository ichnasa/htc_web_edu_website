import type { BiText } from '@/lib/i18n';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface ProjectIdea {
  id: string;
  rarity: Rarity;
  pullRate: number;
  title: BiText;
  tagline: BiText;
  requirements: BiText[];
  exampleHtml: string;
}

export const RARITY_CONFIG: Record<Rarity, {
  label: BiText;
  stars: number;
  color: string;
  bg: string;
  border: string;
  glow: string;
  textColor: string;
}> = {
  common: {
    label: { en: 'Common', id: 'Umum' },
    stars: 1,
    color: '#9ca3af',
    bg: 'bg-gray-50 dark:bg-gray-900/30',
    border: 'border-gray-300 dark:border-gray-700',
    glow: '',
    textColor: 'text-gray-500',
  },
  uncommon: {
    label: { en: 'Uncommon', id: 'Tidak Umum' },
    stars: 2,
    color: '#22c55e',
    bg: 'bg-green-50 dark:bg-green-950/30',
    border: 'border-green-300 dark:border-green-800',
    glow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]',
    textColor: 'text-green-600',
  },
  rare: {
    label: { en: 'Rare', id: 'Langka' },
    stars: 3,
    color: '#3b82f6',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-300 dark:border-blue-800',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.4)]',
    textColor: 'text-blue-600',
  },
  epic: {
    label: { en: 'Epic', id: 'Epik' },
    stars: 4,
    color: '#a855f7',
    bg: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'border-purple-300 dark:border-purple-800',
    glow: 'shadow-[0_0_28px_rgba(168,85,247,0.45)]',
    textColor: 'text-purple-600',
  },
  legendary: {
    label: { en: 'Legendary', id: 'Legendaris' },
    stars: 5,
    color: '#f59e0b',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-300 dark:border-amber-800',
    glow: 'shadow-[0_0_36px_rgba(245,158,11,0.55)]',
    textColor: 'text-amber-500',
  },
};

export const HTML_PROJECTS: ProjectIdea[] = [
  {
    id: 'html-bio-card',
    rarity: 'common',
    pullRate: 40,
    title: { en: 'Personal Bio Card', id: 'Kartu Bio Pribadi' },
    tagline: {
      en: 'A single-page profile card that introduces you (or a fictional character) to the world.',
      id: 'Kartu profil satu halaman yang memperkenalkan kamu (atau karakter fiktif) ke dunia.',
    },
    requirements: [
      {
        en: 'Your name is the largest and most prominent text on the page, with a short role or tagline right below it.',
        id: 'Namamu adalah teks terbesar dan paling menonjol di halaman, dengan peran atau tagline singkat tepat di bawahnya.',
      },
      {
        en: 'A photo (or placeholder image) appears alongside a short paragraph that describes who you are.',
        id: 'Foto (atau gambar placeholder) muncul bersama paragraf singkat yang mendeskripsikan siapa kamu.',
      },
      {
        en: 'A clearly labeled section shows a list of at least five skills or interests.',
        id: 'Bagian berlabel jelas menampilkan daftar minimal lima keahlian atau minat.',
      },
      {
        en: 'Clicking on the links at the bottom of the page would take you to your social profiles (the links can be fictional).',
        id: 'Mengklik tautan di bagian bawah halaman akan membawamu ke profil media sosialmu (tautan bisa fiktif).',
      },
      {
        en: 'The browser tab shows a meaningful title — not just "Untitled".',
        id: 'Tab browser menampilkan judul yang bermakna — bukan hanya "Untitled".',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Alex Rivera — Developer</title></head><body style="margin:0;padding:24px;font-family:'Segoe UI',sans-serif;background:#f9f7f4;color:#2d2d2d;max-width:480px">
<header style="text-align:center;padding:32px 20px 24px;background:white;border-radius:16px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:16px">
  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" style="width:80px;height:80px;border-radius:50%;border:3px solid #e44d26;margin-bottom:12px" alt="Profile">
  <h1 style="margin:0 0 4px;font-size:1.6rem;font-weight:700">Alex Rivera</h1>
  <p style="margin:0;color:#e44d26;font-weight:600;font-size:.95rem">Frontend Developer & Coffee Enthusiast</p>
</header>
<section style="background:white;border-radius:16px;padding:20px 24px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:16px">
  <h2 style="margin:0 0 10px;font-size:1rem;text-transform:uppercase;letter-spacing:.08em;color:#9ca3af;font-weight:600">About Me</h2>
  <p style="margin:0;line-height:1.7;color:#555;font-size:.95rem">I build clean, accessible web interfaces and obsess over pixel-perfect details. Based in Jakarta, open to remote work.</p>
</section>
<section style="background:white;border-radius:16px;padding:20px 24px;box-shadow:0 2px 12px rgba(0,0,0,.08);margin-bottom:16px">
  <h2 style="margin:0 0 12px;font-size:1rem;text-transform:uppercase;letter-spacing:.08em;color:#9ca3af;font-weight:600">Skills</h2>
  <ul style="margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px">
    <li style="background:#fff3f0;color:#e44d26;padding:4px 12px;border-radius:20px;font-size:.85rem;font-weight:500">HTML5</li>
    <li style="background:#f0f3ff;color:#264de4;padding:4px 12px;border-radius:20px;font-size:.85rem;font-weight:500">CSS3</li>
    <li style="background:#fffbeb;color:#c9a000;padding:4px 12px;border-radius:20px;font-size:.85rem;font-weight:500">JavaScript</li>
    <li style="background:#f0fdf4;color:#16a34a;padding:4px 12px;border-radius:20px;font-size:.85rem;font-weight:500">Git</li>
    <li style="background:#fdf4ff;color:#9333ea;padding:4px 12px;border-radius:20px;font-size:.85rem;font-weight:500">Figma</li>
  </ul>
</section>
<footer style="background:white;border-radius:16px;padding:16px 24px;box-shadow:0 2px 12px rgba(0,0,0,.08);display:flex;gap:16px;justify-content:center">
  <a href="#" style="color:#264de4;text-decoration:none;font-weight:600;font-size:.9rem">GitHub</a>
  <a href="#" style="color:#264de4;text-decoration:none;font-weight:600;font-size:.9rem">LinkedIn</a>
  <a href="#" style="color:#264de4;text-decoration:none;font-weight:600;font-size:.9rem">Portfolio</a>
</footer>
</body></html>`,
  },

  {
    id: 'html-recipe-page',
    rarity: 'uncommon',
    pullRate: 25,
    title: { en: 'Recipe Page', id: 'Halaman Resep' },
    tagline: {
      en: 'A complete, readable recipe page for your favourite dish — ingredients, steps, and a chef\'s tip.',
      id: 'Halaman resep lengkap dan mudah dibaca untuk hidangan favoritmu — bahan, langkah, dan tips koki.',
    },
    requirements: [
      {
        en: 'The dish name is displayed as the page headline, accompanied by a mouth-watering photo and a one-sentence description.',
        id: 'Nama hidangan ditampilkan sebagai judul halaman, disertai foto yang menggugah selera dan deskripsi satu kalimat.',
      },
      {
        en: 'Every ingredient is listed in its own line — quantities and item names are easy to scan at a glance.',
        id: 'Setiap bahan tercantum dalam barisnya sendiri — jumlah dan nama bahan mudah dipindai sekilas.',
      },
      {
        en: 'The cooking instructions are numbered so someone following along always knows which step they\'re on.',
        id: 'Instruksi memasak diberi nomor sehingga seseorang yang mengikuti selalu tahu langkah mana yang sedang dilakukan.',
      },
      {
        en: 'A visually distinct "Chef\'s Tip" block appears somewhere on the page with a piece of advice that improves the dish.',
        id: 'Blok "Tips Koki" yang berbeda secara visual muncul di suatu tempat di halaman dengan saran yang memperbaiki hidangan.',
      },
      {
        en: 'The page title in the browser tab includes both the dish name and your site name.',
        id: 'Judul halaman di tab browser mencantumkan nama hidangan dan nama situsmu.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Nasi Goreng Spesial — FoodDiary</title></head><body style="margin:0;font-family:'Segoe UI',sans-serif;background:#fffdf8;color:#2d2d2d;max-width:520px;padding:24px">
<header style="margin-bottom:24px">
  <span style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#e44d26;background:#fff3f0;padding:3px 10px;border-radius:20px">Indonesian</span>
  <h1 style="margin:10px 0 6px;font-size:2rem;font-weight:800;line-height:1.2">Nasi Goreng Spesial</h1>
  <p style="margin:0 0 14px;color:#777;font-size:.95rem">The ultimate fried rice — smoky, fragrant, and better than takeout.</p>
  <img src="https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=220&fit=crop" style="width:100%;border-radius:12px;object-fit:cover;height:200px" alt="Nasi Goreng">
  <div style="display:flex;gap:20px;margin-top:12px;font-size:.85rem;color:#999">
    <span>⏱ 20 mins</span><span>👤 2 servings</span><span>🔥 Medium heat</span>
  </div>
</header>
<section style="margin-bottom:20px">
  <h2 style="font-size:1.1rem;font-weight:700;border-bottom:2px solid #f3f0ea;padding-bottom:8px;margin-bottom:12px">Ingredients</h2>
  <ul style="margin:0;padding:0;list-style:none">
    <li style="padding:6px 0;border-bottom:1px solid #f3f0ea;font-size:.92rem">• 2 cups cooked white rice (day-old)</li>
    <li style="padding:6px 0;border-bottom:1px solid #f3f0ea;font-size:.92rem">• 2 tbsp sweet soy sauce (kecap manis)</li>
    <li style="padding:6px 0;border-bottom:1px solid #f3f0ea;font-size:.92rem">• 2 cloves garlic, minced</li>
    <li style="padding:6px 0;border-bottom:1px solid #f3f0ea;font-size:.92rem">• 1 shallot, sliced thin</li>
    <li style="padding:6px 0;border-bottom:1px solid #f3f0ea;font-size:.92rem">• 2 eggs</li>
    <li style="padding:6px 0;font-size:.92rem">• Salt, white pepper, chili to taste</li>
  </ul>
</section>
<section style="margin-bottom:20px">
  <h2 style="font-size:1.1rem;font-weight:700;border-bottom:2px solid #f3f0ea;padding-bottom:8px;margin-bottom:12px">Instructions</h2>
  <ol style="margin:0;padding-left:20px">
    <li style="padding:6px 0;font-size:.92rem">Heat oil in a wok until smoking. Fry garlic and shallots until golden.</li>
    <li style="padding:6px 0;font-size:.92rem">Push aromatics aside and scramble eggs in the same wok.</li>
    <li style="padding:6px 0;font-size:.92rem">Add rice, breaking up any clumps. Toss everything together.</li>
    <li style="padding:6px 0;font-size:.92rem">Add kecap manis, salt, and pepper. Stir-fry 2 minutes on high heat.</li>
  </ol>
</section>
<blockquote style="margin:0;background:#fff7ed;border-left:4px solid #f59e0b;border-radius:0 8px 8px 0;padding:12px 16px">
  <strong style="font-size:.85rem;color:#b45309;display:block;margin-bottom:4px">👨‍🍳 Chef's Tip</strong>
  <p style="margin:0;font-size:.88rem;color:#92400e;line-height:1.6">Day-old rice is drier and fries up beautifully. Fresh rice turns mushy. If you only have fresh rice, spread it on a tray and refrigerate for an hour first.</p>
</blockquote>
</body></html>`,
  },

  {
    id: 'html-photo-gallery',
    rarity: 'rare',
    pullRate: 18,
    title: { en: 'Themed Photo Gallery', id: 'Galeri Foto Bertema' },
    tagline: {
      en: 'A multi-section photo gallery that groups images by theme, with a nav that jumps to each collection.',
      id: 'Galeri foto multi-bagian yang mengelompokkan gambar berdasarkan tema, dengan nav yang melompat ke setiap koleksi.',
    },
    requirements: [
      {
        en: 'A navigation bar at the top contains links. Clicking any of them instantly scrolls you to that section of the page.',
        id: 'Bilah navigasi di bagian atas berisi tautan. Mengklik salah satunya langsung menggulir ke bagian halaman tersebut.',
      },
      {
        en: 'There are three distinct themed sections, each with its own title and a collection of images.',
        id: 'Ada tiga bagian bertema yang berbeda, masing-masing dengan judul dan koleksi gambarnya sendiri.',
      },
      {
        en: 'Every image has a visible caption below it that describes or names what is shown in the photo.',
        id: 'Setiap gambar memiliki keterangan yang terlihat di bawahnya yang mendeskripsikan atau menamai apa yang ditampilkan dalam foto.',
      },
      {
        en: 'One section includes a sidebar note — a short paragraph of context about that theme — sitting next to the photos.',
        id: 'Satu bagian menyertakan catatan sidebar — paragraf singkat konteks tentang tema tersebut — yang berada di sebelah foto-foto.',
      },
      {
        en: 'The page structure reads logically even if you turn off all styles — headings, captions, and links still make sense as plain text.',
        id: 'Struktur halaman terbaca secara logis bahkan jika kamu mematikan semua gaya — judul, keterangan, dan tautan tetap masuk akal sebagai teks biasa.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Pixel Gallery</title></head><body style="margin:0;font-family:'Segoe UI',sans-serif;background:#111;color:#eee;max-width:520px;padding:0">
<nav style="background:#1a1a1a;padding:12px 20px;display:flex;gap:20px;position:sticky;top:0;border-bottom:1px solid #333">
  <a href="#nature" style="color:#4ade80;text-decoration:none;font-size:.85rem;font-weight:600">🌿 Nature</a>
  <a href="#city" style="color:#60a5fa;text-decoration:none;font-size:.85rem;font-weight:600">🏙 City</a>
  <a href="#food" style="color:#fb923c;text-decoration:none;font-size:.85rem;font-weight:600">🍜 Food</a>
</nav>
<main style="padding:24px">
  <section id="nature" style="margin-bottom:32px">
    <h2 style="font-size:1.3rem;font-weight:700;color:#4ade80;margin:0 0 16px;display:flex;align-items:center;gap:8px">🌿 Nature</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <figure style="margin:0">
        <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=130&fit=crop" style="width:100%;border-radius:8px;display:block" alt="Forest path">
        <figcaption style="font-size:.75rem;color:#9ca3af;margin-top:5px;text-align:center">Sunlit forest path, Borneo</figcaption>
      </figure>
      <figure style="margin:0">
        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=130&fit=crop" style="width:100%;border-radius:8px;display:block" alt="Mountain lake">
        <figcaption style="font-size:.75rem;color:#9ca3af;margin-top:5px;text-align:center">Mountain lake at dusk</figcaption>
      </figure>
    </div>
  </section>
  <section id="city" style="margin-bottom:32px">
    <h2 style="font-size:1.3rem;font-weight:700;color:#60a5fa;margin:0 0 16px">🏙 City</h2>
    <div style="display:flex;gap:10px;align-items:flex-start">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1">
        <figure style="margin:0">
          <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=200&h=130&fit=crop" style="width:100%;border-radius:8px;display:block" alt="Skyline">
          <figcaption style="font-size:.75rem;color:#9ca3af;margin-top:5px;text-align:center">Evening skyline</figcaption>
        </figure>
        <figure style="margin:0">
          <img src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=200&h=130&fit=crop" style="width:100%;border-radius:8px;display:block" alt="Night market">
          <figcaption style="font-size:.75rem;color:#9ca3af;margin-top:5px;text-align:center">Jakarta night market</figcaption>
        </figure>
      </div>
      <aside style="width:120px;background:#1e293b;padding:10px;border-radius:8px;font-size:.75rem;color:#94a3b8;line-height:1.5;flex-shrink:0">Urban photography captures the energy and rhythm of city life after dark.</aside>
    </div>
  </section>
  <section id="food">
    <h2 style="font-size:1.3rem;font-weight:700;color:#fb923c;margin:0 0 16px">🍜 Food</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <figure style="margin:0">
        <img src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=130&fit=crop" style="width:100%;border-radius:8px;display:block" alt="Ramen">
        <figcaption style="font-size:.75rem;color:#9ca3af;margin-top:5px;text-align:center">Tonkotsu ramen, Tokyo</figcaption>
      </figure>
      <figure style="margin:0">
        <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&h=130&fit=crop" style="width:100%;border-radius:8px;display:block" alt="Salad bowl">
        <figcaption style="font-size:.75rem;color:#9ca3af;margin-top:5px;text-align:center">Rainbow grain bowl</figcaption>
      </figure>
    </div>
  </section>
</main>
</body></html>`,
  },

  {
    id: 'html-restaurant-menu',
    rarity: 'epic',
    pullRate: 12,
    title: { en: 'Restaurant Menu', id: 'Menu Restoran' },
    tagline: {
      en: 'A full digital menu for a fictional restaurant — starters, mains, desserts, today\'s special, and a reservation form.',
      id: 'Menu digital lengkap untuk restoran fiktif — pembuka, menu utama, dessert, spesial hari ini, dan formulir reservasi.',
    },
    requirements: [
      {
        en: 'The restaurant\'s name, a logo or emoji, and a short tagline appear prominently at the top.',
        id: 'Nama restoran, logo atau emoji, dan tagline singkat muncul secara menonjol di bagian atas.',
      },
      {
        en: 'Three separate menu sections exist — Appetizers, Main Course, and Desserts — each with its own heading and a list of dishes where each dish shows its name, description, and price.',
        id: 'Tiga bagian menu terpisah ada — Pembuka, Menu Utama, dan Dessert — masing-masing dengan judulnya sendiri dan daftar hidangan di mana setiap hidangan menampilkan nama, deskripsi, dan harga.',
      },
      {
        en: 'A "Today\'s Special" spotlight box sits visually apart from the regular menu, drawing the eye with its distinct appearance.',
        id: 'Kotak sorotan "Spesial Hari Ini" berdiri secara visual terpisah dari menu biasa, menarik perhatian dengan tampilan yang berbeda.',
      },
      {
        en: 'At the bottom there is a reservation form — a visitor can fill in their name, preferred date, time, and party size before submitting.',
        id: 'Di bagian bawah ada formulir reservasi — pengunjung dapat mengisi nama, tanggal pilihan, waktu, dan jumlah tamu sebelum mengirimkan.',
      },
      {
        en: 'The browser tab reads something like "Warung Bintang — Menu" so a visitor knows exactly which page they\'re on.',
        id: 'Tab browser bertuliskan sesuatu seperti "Warung Bintang — Menu" sehingga pengunjung tahu persis halaman mana yang mereka lihat.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Warung Bintang — Menu</title></head><body style="margin:0;font-family:'Segoe UI',sans-serif;background:#fffdf8;color:#2d2d2d;max-width:520px;padding:0">
<header style="background:#1a0a00;color:white;padding:28px 24px;text-align:center">
  <div style="font-size:2.5rem;margin-bottom:6px">🌟</div>
  <h1 style="margin:0 0 4px;font-size:1.8rem;font-weight:800;letter-spacing:-.02em">Warung Bintang</h1>
  <p style="margin:0;color:#f59e0b;font-style:italic;font-size:.9rem">Where every dish tells a story</p>
</header>
<div style="padding:20px 24px">
  <aside style="background:#fef3c7;border:2px solid #f59e0b;border-radius:12px;padding:16px;margin-bottom:24px">
    <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#b45309;margin-bottom:6px">⭐ Today's Special</div>
    <div style="font-weight:700;font-size:1.05rem;color:#1a0a00">Rendang Wagyu</div>
    <div style="font-size:.85rem;color:#78350f;margin:4px 0">Slow-cooked Wagyu beef in rich coconut-spiced gravy, served with fragrant pandan rice.</div>
    <div style="font-weight:700;color:#b45309;font-size:1rem;margin-top:6px">Rp 185.000</div>
  </aside>
  <section style="margin-bottom:20px">
    <h2 style="font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;color:#9ca3af;font-weight:700;margin:0 0 10px;border-bottom:1px solid #f0ebe3;padding-bottom:8px">Appetizers</h2>
    <dl style="margin:0">
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0ebe3">
        <div><dt style="font-weight:600;font-size:.9rem;margin:0">Lumpia Udang</dt><dd style="margin:0;font-size:.8rem;color:#888">Crispy prawn spring rolls with sweet chili sauce</dd></div>
        <dd style="margin:0;font-weight:600;font-size:.9rem;color:#e44d26">45k</dd>
      </div>
      <div style="display:flex;justify-content:space-between;padding:8px 0">
        <div><dt style="font-weight:600;font-size:.9rem;margin:0">Soto Kuning</dt><dd style="margin:0;font-size:.8rem;color:#888">Golden turmeric broth with chicken, rice cake</dd></div>
        <dd style="margin:0;font-weight:600;font-size:.9rem;color:#e44d26">55k</dd>
      </div>
    </dl>
  </section>
  <section style="margin-bottom:20px">
    <h2 style="font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;color:#9ca3af;font-weight:700;margin:0 0 10px;border-bottom:1px solid #f0ebe3;padding-bottom:8px">Main Course</h2>
    <dl style="margin:0">
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0ebe3">
        <div><dt style="font-weight:600;font-size:.9rem;margin:0">Ayam Bakar Madu</dt><dd style="margin:0;font-size:.8rem;color:#888">Honey-glazed grilled chicken with sambal matah</dd></div>
        <dd style="margin:0;font-weight:600;font-size:.9rem;color:#e44d26">95k</dd>
      </div>
    </dl>
  </section>
  <section style="background:#f9f5ef;border-radius:12px;padding:16px">
    <h2 style="font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;color:#9ca3af;font-weight:700;margin:0 0 12px">Reserve a Table</h2>
    <form style="display:grid;gap:8px">
      <input placeholder="Your name" style="padding:8px 12px;border:1px solid #ddd;border-radius:8px;font-size:.85rem;outline:none">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <input type="date" style="padding:8px 12px;border:1px solid #ddd;border-radius:8px;font-size:.85rem">
        <select style="padding:8px 12px;border:1px solid #ddd;border-radius:8px;font-size:.85rem"><option>7:00 PM</option><option>8:00 PM</option></select>
      </div>
      <button style="background:#1a0a00;color:white;border:none;padding:10px;border-radius:8px;font-weight:600;font-size:.9rem;cursor:pointer">Reserve Now</button>
    </form>
  </section>
</div>
</body></html>`,
  },

  {
    id: 'html-portfolio',
    rarity: 'legendary',
    pullRate: 5,
    title: { en: 'Semantic Portfolio Page', id: 'Halaman Portfolio Semantik' },
    tagline: {
      en: 'A complete multi-section personal portfolio — the kind a junior developer would actually share with recruiters.',
      id: 'Portfolio pribadi multi-bagian yang lengkap — jenis yang benar-benar akan dibagikan oleh developer junior kepada rekruter.',
    },
    requirements: [
      {
        en: 'A navigation bar sits at the top of the page. Every link scrolls smoothly to its matching section: About, Projects, Experience, Contact.',
        id: 'Bilah navigasi berada di bagian atas halaman. Setiap tautan menggulir dengan lancar ke bagian yang sesuai: Tentang, Proyek, Pengalaman, Kontak.',
      },
      {
        en: 'A hero section introduces you immediately — your name, your current role or learning status, and a two-sentence bio.',
        id: 'Bagian hero memperkenalkan kamu segera — namamu, peran atau status belajarmu saat ini, dan bio dua kalimat.',
      },
      {
        en: 'Three project cards each show a project title, a one-line description of what it does, and a link to view it.',
        id: 'Tiga kartu proyek masing-masing menampilkan judul proyek, deskripsi satu baris tentang apa yang dilakukannya, dan tautan untuk melihatnya.',
      },
      {
        en: 'An experience or education timeline lists entries in chronological order — each entry shows a date range, an organization name, and a short description.',
        id: 'Timeline pengalaman atau pendidikan mencantumkan entri dalam urutan kronologis — setiap entri menampilkan rentang tanggal, nama organisasi, dan deskripsi singkat.',
      },
      {
        en: 'A contact section contains a form (name, email, message) and a footer with social links — the last thing a recruiter sees before closing the page.',
        id: 'Bagian kontak berisi formulir (nama, email, pesan) dan footer dengan tautan sosial — hal terakhir yang dilihat rekruter sebelum menutup halaman.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Rania Putri — Portfolio</title></head><body style="margin:0;font-family:'Segoe UI',sans-serif;background:#0f0f0f;color:#e5e5e5;max-width:520px">
<nav style="background:#1a1a1a;padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #2a2a2a;position:sticky;top:0">
  <strong style="color:white;font-size:.95rem">rania.dev</strong>
  <div style="display:flex;gap:16px">
    <a href="#projects" style="color:#9ca3af;text-decoration:none;font-size:.8rem">Projects</a>
    <a href="#experience" style="color:#9ca3af;text-decoration:none;font-size:.8rem">Experience</a>
    <a href="#contact" style="color:#9ca3af;text-decoration:none;font-size:.8rem">Contact</a>
  </div>
</nav>
<header style="padding:40px 24px 32px;border-bottom:1px solid #2a2a2a">
  <div style="display:inline-block;background:#a855f733;color:#c084fc;font-size:.75rem;font-weight:600;padding:3px 12px;border-radius:20px;margin-bottom:12px;border:1px solid #a855f755">Available for hire</div>
  <h1 style="margin:0 0 6px;font-size:2rem;font-weight:800">Rania Putri</h1>
  <p style="margin:0 0 12px;color:#a855f7;font-weight:600">Frontend Developer</p>
  <p style="margin:0;color:#9ca3af;font-size:.9rem;line-height:1.7">I build clean, accessible web interfaces and care deeply about user experience. Currently completing my CS degree while freelancing.</p>
</header>
<section id="projects" style="padding:24px;border-bottom:1px solid #2a2a2a">
  <h2 style="margin:0 0 16px;font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;color:#9ca3af">Featured Projects</h2>
  <div style="display:grid;gap:10px">
    <article style="background:#1a1a1a;border-radius:10px;padding:14px;border:1px solid #2a2a2a">
      <h3 style="margin:0 0 4px;font-size:.95rem;font-weight:600">WeatherNow</h3>
      <p style="margin:0 0 8px;font-size:.8rem;color:#9ca3af">Real-time weather dashboard using the Open-Meteo API</p>
      <a href="#" style="font-size:.75rem;color:#a855f7;text-decoration:none;font-weight:600">View project →</a>
    </article>
    <article style="background:#1a1a1a;border-radius:10px;padding:14px;border:1px solid #2a2a2a">
      <h3 style="margin:0 0 4px;font-size:.95rem;font-weight:600">MarkdownLive</h3>
      <p style="margin:0 0 8px;font-size:.8rem;color:#9ca3af">Live Markdown-to-HTML previewer with syntax toolbar</p>
      <a href="#" style="font-size:.75rem;color:#a855f7;text-decoration:none;font-weight:600">View project →</a>
    </article>
  </div>
</section>
<section id="experience" style="padding:24px;border-bottom:1px solid #2a2a2a">
  <h2 style="margin:0 0 16px;font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;color:#9ca3af">Experience</h2>
  <ol style="margin:0;padding:0;list-style:none;display:grid;gap:12px">
    <li style="display:flex;gap:12px">
      <div style="width:2px;background:#2a2a2a;margin:4px 0;flex-shrink:0;position:relative"><div style="width:8px;height:8px;background:#a855f7;border-radius:50%;position:absolute;top:0;left:-3px"></div></div>
      <div><div style="font-size:.75rem;color:#9ca3af;margin-bottom:3px">2023 – Present</div><div style="font-weight:600;font-size:.9rem">Freelance Web Developer</div><div style="font-size:.8rem;color:#9ca3af;margin-top:2px">Building landing pages and dashboards for local businesses</div></div>
    </li>
    <li style="display:flex;gap:12px">
      <div style="width:2px;background:#2a2a2a;margin:4px 0;flex-shrink:0;position:relative"><div style="width:8px;height:8px;background:#6b7280;border-radius:50%;position:absolute;top:0;left:-3px"></div></div>
      <div><div style="font-size:.75rem;color:#9ca3af;margin-bottom:3px">2021 – 2025</div><div style="font-weight:600;font-size:.9rem">BSc Computer Science, Universitas Indonesia</div><div style="font-size:.8rem;color:#9ca3af;margin-top:2px">GPA 3.7 — Focus on web technologies and HCI</div></div>
    </li>
  </ol>
</section>
<section id="contact" style="padding:24px">
  <h2 style="margin:0 0 14px;font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;color:#9ca3af">Get in Touch</h2>
  <form style="display:grid;gap:8px;margin-bottom:16px">
    <input placeholder="Your name" style="padding:8px 12px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;color:white;font-size:.85rem;outline:none">
    <input placeholder="Email address" style="padding:8px 12px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;color:white;font-size:.85rem;outline:none">
    <textarea placeholder="Your message..." rows="3" style="padding:8px 12px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;color:white;font-size:.85rem;outline:none;resize:none"></textarea>
    <button style="background:#a855f7;color:white;border:none;padding:10px;border-radius:8px;font-weight:600;cursor:pointer">Send Message</button>
  </form>
  <footer style="display:flex;gap:16px">
    <a href="#" style="color:#9ca3af;font-size:.85rem;text-decoration:none">GitHub</a>
    <a href="#" style="color:#9ca3af;font-size:.85rem;text-decoration:none">LinkedIn</a>
    <a href="#" style="color:#9ca3af;font-size:.85rem;text-decoration:none">Twitter</a>
  </footer>
</section>
</body></html>`,
  },
];

export const CSS_PROJECTS: ProjectIdea[] = [
  {
    id: 'css-blog-post',
    rarity: 'common',
    pullRate: 40,
    title: { en: 'Styled Blog Post', id: 'Posting Blog Bergaya' },
    tagline: {
      en: 'Transform a plain HTML article into a polished, readable blog post using only CSS.',
      id: 'Ubah artikel HTML biasa menjadi posting blog yang rapi dan mudah dibaca menggunakan CSS saja.',
    },
    requirements: [
      {
        en: 'The reading area has a comfortable maximum width and sits centered on the page — it does not stretch to fill a wide screen.',
        id: 'Area baca memiliki lebar maksimum yang nyaman dan berada di tengah halaman — tidak memanjang mengisi layar lebar.',
      },
      {
        en: 'Text is pleasant to read: a clean typeface, a font size that doesn\'t require squinting, and generous line spacing between lines.',
        id: 'Teks menyenangkan untuk dibaca: jenis huruf yang bersih, ukuran font yang tidak memerlukan pandangan tajam, dan spasi baris yang luas di antara baris.',
      },
      {
        en: 'Heading levels are visually distinct — a reader can tell at a glance that h1 > h2 > h3 without reading the content.',
        id: 'Tingkat judul berbeda secara visual — pembaca dapat membedakan sekilas bahwa h1 > h2 > h3 tanpa membaca kontennya.',
      },
      {
        en: 'Quoted text (blockquote) looks distinct from body text — it clearly signals "this is someone else\'s words".',
        id: 'Teks yang dikutip (blockquote) terlihat berbeda dari teks isi — dengan jelas menandakan "ini adalah kata-kata orang lain".',
      },
      {
        en: 'The whole article appears inside a card — lifted off the background with a subtle shadow and some internal padding.',
        id: 'Seluruh artikel muncul di dalam kartu — terangkat dari latar belakang dengan bayangan halus dan beberapa padding internal.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>The Web is for Everyone</title><style>*{margin:0;box-sizing:border-box}body{background:#f5f3ef;padding:32px 16px;font-family:'Georgia',serif}article{max-width:560px;margin:0 auto;background:white;border-radius:16px;box-shadow:0 4px 24px rgba(0,0,0,.08);padding:40px 44px}.tag{font-family:'Segoe UI',sans-serif;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#e44d26;background:#fff3f0;padding:3px 10px;border-radius:20px;display:inline-block;margin-bottom:20px}h1{font-size:2rem;line-height:1.25;font-weight:800;color:#111;margin-bottom:16px;letter-spacing:-.02em}p{font-size:1.05rem;line-height:1.8;color:#444;margin-bottom:20px}h2{font-size:1.2rem;font-weight:700;color:#111;margin:28px 0 12px;font-family:'Segoe UI',sans-serif}blockquote{border-left:4px solid #e44d26;margin:24px 0;padding:12px 20px;background:#fff8f6;border-radius:0 8px 8px 0}blockquote p{color:#7a4038;font-style:italic;margin:0;font-size:.97rem}.author{display:flex;align-items:center;gap:12px;margin-top:28px;padding-top:20px;border-top:1px solid #f0ebe3}.author-info span{font-size:.75rem;color:#999;font-family:'Segoe UI',sans-serif}.author-name{font-weight:700;font-size:.9rem;font-family:'Segoe UI',sans-serif;color:#111;display:block}</style></head><body>
<article>
  <span class="tag">Design</span>
  <h1>The Web is for Everyone</h1>
  <p>The original vision of the web was radical: a universal space where any document could link to any other, accessible to anyone with a connection. That ideal is worth fighting for.</p>
  <blockquote><p>"The power of the web is in its universality. Access by everyone regardless of disability is an essential aspect." — Tim Berners-Lee</p></blockquote>
  <h2>Why Accessibility Matters</h2>
  <p>Over a billion people live with some form of disability. When we build inaccessible interfaces, we exclude a huge portion of the population — not by accident, but by inaction.</p>
  <div class="author">
    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie" style="width:42px;height:42px;border-radius:50%;background:#f0ebe3" alt="Author">
    <div class="author-info"><span class="author-name">Jamie Lim</span><span>Published March 8, 2025 · 4 min read</span></div>
  </div>
</article>
</body></html>`,
  },

  {
    id: 'css-product-card',
    rarity: 'uncommon',
    pullRate: 25,
    title: { en: 'Product Card Component', id: 'Komponen Kartu Produk' },
    tagline: {
      en: 'A polished shop product card with hover interactions, a badge, and a styled call-to-action button.',
      id: 'Kartu produk toko yang rapi dengan interaksi hover, lencana, dan tombol call-to-action yang digaya.',
    },
    requirements: [
      {
        en: 'When you hover the card, it visibly reacts — it rises or grows slightly and its shadow deepens.',
        id: 'Saat kamu mengarahkan kursor ke kartu, kartu bereaksi secara nyata — sedikit naik atau membesar dan bayangannya semakin dalam.',
      },
      {
        en: 'A small badge label ("NEW" or "SALE") floats in the corner of the product image without being covered by other elements.',
        id: 'Label lencana kecil ("BARU" atau "DISKON") mengambang di sudut gambar produk tanpa tertutup oleh elemen lain.',
      },
      {
        en: 'The product name, price, and star rating are visually balanced and easy to scan — nothing feels cramped or out of place.',
        id: 'Nama produk, harga, dan rating bintang seimbang secara visual dan mudah dipindai — tidak ada yang terasa penuh sesak atau tidak pada tempatnya.',
      },
      {
        en: 'The "Buy Now" button changes appearance when hovered — a color shift, a glow, or some other clear visual signal.',
        id: 'Tombol "Beli Sekarang" berubah tampilan saat di-hover — pergeseran warna, cahaya, atau sinyal visual lainnya yang jelas.',
      },
      {
        en: 'Multiple cards displayed side-by-side look evenly spaced and identical in size — they don\'t shift or wrap inconsistently.',
        id: 'Beberapa kartu yang ditampilkan berdampingan terlihat berspasi merata dan identik ukurannya — tidak bergeser atau terbungkus secara tidak konsisten.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Product Cards</title><style>*{margin:0;box-sizing:border-box}body{background:#f0f2f5;padding:32px 16px;font-family:'Segoe UI',sans-serif;display:flex;gap:16px;justify-content:center;flex-wrap:wrap}.card{width:220px;background:white;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.08);transition:transform .25s,box-shadow .25s;cursor:pointer}.card:hover{transform:translateY(-6px);box-shadow:0 12px 32px rgba(0,0,0,.15)}.img-wrap{position:relative;overflow:hidden}.img-wrap img{width:100%;height:160px;object-fit:cover;display:block;transition:transform .3s}.card:hover .img-wrap img{transform:scale(1.06)}.badge{position:absolute;top:10px;left:10px;background:#e44d26;color:white;font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;padding:3px 8px;border-radius:20px}.badge.new{background:#22c55e}.body{padding:14px 16px}.title{font-weight:700;font-size:.95rem;color:#111;margin-bottom:6px;line-height:1.3}.stars{color:#f59e0b;font-size:.8rem;margin-bottom:8px}.price-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.price{font-size:1.1rem;font-weight:800;color:#111}.old-price{font-size:.8rem;color:#bbb;text-decoration:line-through}.btn{display:block;width:100%;padding:9px;background:#111;color:white;border:none;border-radius:8px;font-weight:600;font-size:.85rem;cursor:pointer;transition:background .2s}.btn:hover{background:#e44d26}</style></head><body>
<div class="card">
  <div class="img-wrap">
    <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop" alt="Watch">
    <span class="badge">SALE</span>
  </div>
  <div class="body">
    <div class="title">Minimalist Watch Pro</div>
    <div class="stars">★★★★☆ <span style="color:#999;font-size:.75rem">(128)</span></div>
    <div class="price-row"><span class="price">Rp 450k</span><span class="old-price">600k</span></div>
    <button class="btn">Buy Now</button>
  </div>
</div>
<div class="card">
  <div class="img-wrap">
    <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&h=200&fit=crop" alt="Perfume">
    <span class="badge new">NEW</span>
  </div>
  <div class="body">
    <div class="title">Forest Dew Perfume</div>
    <div class="stars">★★★★★ <span style="color:#999;font-size:.75rem">(56)</span></div>
    <div class="price-row"><span class="price">Rp 280k</span></div>
    <button class="btn">Buy Now</button>
  </div>
</div>
</body></html>`,
  },

  {
    id: 'css-animated-nav',
    rarity: 'rare',
    pullRate: 18,
    title: { en: 'Animated Navigation Bar', id: 'Bilah Navigasi Animasi' },
    tagline: {
      en: 'A stylish sticky navigation bar with smooth link animations and a CSS-only dropdown menu.',
      id: 'Bilah navigasi sticky yang stylish dengan animasi tautan yang halus dan menu dropdown hanya dengan CSS.',
    },
    requirements: [
      {
        en: 'When you scroll down the page, the navbar stays fixed at the top and changes its appearance — for example, it gains a background or shadow it didn\'t have at the top.',
        id: 'Saat kamu menggulir halaman ke bawah, navbar tetap terpasang di bagian atas dan mengubah tampilannya — misalnya, mendapatkan latar belakang atau bayangan yang tidak dimilikinya di bagian atas.',
      },
      {
        en: 'When hovering a nav link, an animated underline slides in from the left or grows from the center — it does not just appear instantly.',
        id: 'Saat mengarahkan kursor ke tautan nav, garis bawah animasi meluncur masuk dari kiri atau tumbuh dari tengah — tidak hanya muncul secara instan.',
      },
      {
        en: 'One of the nav links reveals a dropdown menu when hovered — the dropdown fades or slides in rather than just appearing.',
        id: 'Salah satu tautan nav memunculkan menu dropdown saat di-hover — dropdown memudar atau meluncur masuk daripada hanya muncul.',
      },
      {
        en: 'On a narrow screen (like a phone), the nav links collapse behind a hamburger icon. Activating the icon shows all the links stacked vertically.',
        id: 'Di layar sempit (seperti ponsel), tautan nav tersembunyi di balik ikon hamburger. Mengaktifkan ikon menampilkan semua tautan yang ditumpuk secara vertikal.',
      },
      {
        en: 'Every transition and animation is smooth — nothing flickers, snaps, or disappears abruptly.',
        id: 'Setiap transisi dan animasi halus — tidak ada yang berkedip, tiba-tiba, atau menghilang secara tiba-tiba.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Animated Nav Demo</title><style>*{margin:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:#0f0f0f;min-height:400px}nav{position:sticky;top:0;background:rgba(15,15,15,.9);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.08);padding:0 24px;display:flex;justify-content:space-between;align-items:center;height:56px;z-index:10}.logo{color:white;font-weight:800;font-size:1rem;letter-spacing:-.02em}.nav-links{display:flex;gap:4px;list-style:none}.nav-links li{position:relative}.nav-links a{display:block;color:rgba(255,255,255,.7);text-decoration:none;font-size:.85rem;padding:8px 14px;border-radius:6px;transition:color .2s;position:relative}.nav-links a::after{content:'';position:absolute;bottom:4px;left:14px;right:14px;height:2px;background:#a855f7;border-radius:2px;transform:scaleX(0);transform-origin:left;transition:transform .25s ease}.nav-links a:hover{color:white}.nav-links a:hover::after{transform:scaleX(1)}.dropdown{position:absolute;top:calc(100% + 8px);left:0;background:#1a1a1a;border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:8px;min-width:160px;opacity:0;visibility:hidden;transform:translateY(-8px);transition:all .2s ease}.dropdown a{display:block;color:rgba(255,255,255,.7);text-decoration:none;font-size:.82rem;padding:7px 12px;border-radius:6px;white-space:nowrap}.dropdown a::after{display:none}.dropdown a:hover{background:rgba(255,255,255,.08);color:white}.has-dropdown:hover .dropdown{opacity:1;visibility:visible;transform:translateY(0)}.hero{padding:80px 24px;text-align:center}.hero h1{font-size:2.5rem;font-weight:800;color:white;margin-bottom:12px}.hero p{color:rgba(255,255,255,.5);font-size:1rem}</style></head><body>
<nav>
  <span class="logo">⚡ NexaUI</span>
  <ul class="nav-links">
    <li><a href="#">Home</a></li>
    <li class="has-dropdown">
      <a href="#">Products ▾</a>
      <div class="dropdown">
        <a href="#">Design System</a>
        <a href="#">Component Library</a>
        <a href="#">Figma Plugin</a>
      </div>
    </li>
    <li><a href="#">Docs</a></li>
    <li><a href="#">Pricing</a></li>
  </ul>
</nav>
<div class="hero">
  <h1>Hover the nav links</h1>
  <p>Watch the animated underline and dropdown in action</p>
</div>
</body></html>`,
  },

  {
    id: 'css-art-poster',
    rarity: 'epic',
    pullRate: 12,
    title: { en: 'Pure CSS Art Poster', id: 'Poster Seni CSS Murni' },
    tagline: {
      en: 'A visual poster made entirely from CSS — no images allowed. Only shapes, gradients, and animations.',
      id: 'Poster visual yang dibuat sepenuhnya dari CSS — tidak ada gambar yang diizinkan. Hanya bentuk, gradien, dan animasi.',
    },
    requirements: [
      {
        en: 'The poster depicts a recognizable scene or concept — a viewer should be able to tell what it represents without reading any label.',
        id: 'Poster menggambarkan adegan atau konsep yang dapat dikenali — pemirsa harus dapat mengetahui apa yang diwakilinya tanpa membaca label apa pun.',
      },
      {
        en: 'At least three distinct visual layers are present — for example a sky, a ground, and objects in between.',
        id: 'Setidaknya tiga lapisan visual yang berbeda hadir — misalnya langit, tanah, dan objek di antaranya.',
      },
      {
        en: 'One element on the poster is animated — it moves, blinks, pulses, or loops continuously on its own.',
        id: 'Satu elemen pada poster dianimasi — bergerak, berkelip, berdenyut, atau berulang secara terus-menerus sendiri.',
      },
      {
        en: 'The poster has a title or short label styled with a custom font and positioned intentionally as part of the composition.',
        id: 'Poster memiliki judul atau label singkat yang digaya dengan font kustom dan diposisikan secara sengaja sebagai bagian dari komposisi.',
      },
      {
        en: 'The whole composition fits neatly inside a fixed-size poster frame — nothing bleeds outside the border.',
        id: 'Seluruh komposisi pas masuk ke dalam bingkai poster berukuran tetap — tidak ada yang keluar dari batas.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>CSS Night Sky</title><style>*{margin:0;box-sizing:border-box}body{background:#0a0a1a;display:flex;justify-content:center;align-items:center;min-height:100vh;padding:20px;font-family:'Georgia',serif}
.poster{width:320px;height:400px;position:relative;overflow:hidden;border-radius:8px;border:3px solid rgba(255,255,255,.15);box-shadow:0 0 60px rgba(100,60,200,.4)}
.sky{position:absolute;inset:0;background:linear-gradient(180deg,#050510 0%,#0d0a2a 40%,#1a1040 70%,#2d1a60 100%)}
.stars-wrap{position:absolute;inset:0}
.star{position:absolute;background:white;border-radius:50%}
.s1{width:2px;height:2px;top:8%;left:15%;animation:twinkle 2.1s infinite alternate}
.s2{width:3px;height:3px;top:12%;left:70%;animation:twinkle 1.7s infinite alternate .5s}
.s3{width:2px;height:2px;top:20%;left:40%;animation:twinkle 2.4s infinite alternate .2s}
.s4{width:1px;height:1px;top:6%;left:55%;animation:twinkle 1.9s infinite alternate .8s}
.s5{width:2px;height:2px;top:25%;left:85%;animation:twinkle 2.2s infinite alternate .3s}
.s6{width:3px;height:3px;top:15%;left:28%;animation:twinkle 1.5s infinite alternate .6s}
.s7{width:1px;height:1px;top:30%;left:62%;animation:twinkle 2s infinite alternate .1s}
@keyframes twinkle{0%{opacity:.2;transform:scale(1)}100%{opacity:1;transform:scale(1.6)}}
.moon{position:absolute;top:40px;right:50px;width:60px;height:60px;background:#fef9c3;border-radius:50%;box-shadow:0 0 30px 10px rgba(254,249,195,.25)}.moon::after{content:'';position:absolute;top:-4px;right:-10px;width:54px;height:54px;background:#0d0a2a;border-radius:50%}
.mountain{position:absolute;bottom:110px;left:0;right:0;height:180px}
.m1{position:absolute;bottom:0;left:-20px;border-left:120px solid transparent;border-right:120px solid transparent;border-bottom:180px solid #1a1540}
.m2{position:absolute;bottom:0;right:-20px;border-left:110px solid transparent;border-right:110px solid transparent;border-bottom:160px solid #150f38}
.m3{position:absolute;bottom:0;left:80px;border-left:90px solid transparent;border-right:90px solid transparent;border-bottom:140px solid #211b55}
.snow1{position:absolute;top:0;left:93px;border-left:27px solid transparent;border-right:27px solid transparent;border-bottom:30px solid white;opacity:.9}
.ground{position:absolute;bottom:0;left:0;right:0;height:120px;background:linear-gradient(180deg,#0d1020 0%,#1a2444 100%)}
.lake{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);width:140px;height:40px;background:linear-gradient(180deg,#1a3060,#0d1a3a);border-radius:50%;border:1px solid rgba(255,255,255,.1)}
.moon-ref{position:absolute;top:5px;left:50%;transform:translateX(-50%);width:20px;height:20px;background:rgba(254,249,195,.15);border-radius:50%}
.title{position:absolute;bottom:10px;left:0;right:0;text-align:center;color:rgba(255,255,255,.7);font-size:.7rem;letter-spacing:.25em;text-transform:uppercase}
</style></head><body>
<div class="poster">
  <div class="sky"></div>
  <div class="stars-wrap"><div class="star s1"></div><div class="star s2"></div><div class="star s3"></div><div class="star s4"></div><div class="star s5"></div><div class="star s6"></div><div class="star s7"></div></div>
  <div class="moon"></div>
  <div class="mountain"><div class="m1"></div><div class="snow1"></div><div class="m2"></div><div class="m3"></div></div>
  <div class="ground"><div class="lake"><div class="moon-ref"></div></div></div>
  <div class="title">Silent Mountain · CSS Art</div>
</div>
</body></html>`,
  },

  {
    id: 'css-dashboard',
    rarity: 'legendary',
    pullRate: 5,
    title: { en: 'Responsive Dashboard Layout', id: 'Tata Letak Dashboard Responsif' },
    tagline: {
      en: 'A full data dashboard layout — sidebar, metric cards, chart areas, and a data table — built with CSS Grid and Flexbox.',
      id: 'Tata letak dashboard data penuh — sidebar, kartu metrik, area grafik, dan tabel data — dibangun dengan CSS Grid dan Flexbox.',
    },
    requirements: [
      {
        en: 'The page is divided into a sidebar on the left and a main content area on the right — they sit side by side at all times on desktop.',
        id: 'Halaman dibagi menjadi sidebar di kiri dan area konten utama di kanan — keduanya berdampingan setiap saat di desktop.',
      },
      {
        en: 'Four metric summary cards sit in a row at the top of the main area — each shows a label, a big number, and a small change indicator.',
        id: 'Empat kartu ringkasan metrik berada dalam satu baris di bagian atas area utama — masing-masing menampilkan label, angka besar, dan indikator perubahan kecil.',
      },
      {
        en: 'Below the metric cards are two chart placeholder boxes — one takes up roughly twice the width of the other.',
        id: 'Di bawah kartu metrik terdapat dua kotak placeholder grafik — satu mengambil sekitar dua kali lebar yang lain.',
      },
      {
        en: 'A data table with at least four columns and five rows fills the lower portion of the main area. Column headers are visually distinct from data rows.',
        id: 'Tabel data dengan setidaknya empat kolom dan lima baris mengisi bagian bawah area utama. Header kolom berbeda secara visual dari baris data.',
      },
      {
        en: 'On a phone-sized screen, the sidebar collapses and the metric cards stack vertically — the layout remains fully usable.',
        id: 'Di layar berukuran ponsel, sidebar runtuh dan kartu metrik tersusun secara vertikal — tata letak tetap dapat digunakan sepenuhnya.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Dashboard</title><style>*{margin:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:#0f1117;color:#e2e8f0;display:flex;min-height:400px;font-size:13px}
.sidebar{width:200px;background:#161b27;border-right:1px solid #1e2536;padding:20px 12px;flex-shrink:0;display:flex;flex-direction:column;gap:4px}
.logo{font-weight:800;font-size:.95rem;color:white;padding:8px 12px;margin-bottom:8px}
.nav-item{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;color:#94a3b8;cursor:pointer;font-size:.82rem}
.nav-item.active{background:#1e40af22;color:#60a5fa}
.nav-item:hover:not(.active){background:#1e2536}
.main{flex:1;overflow:auto;padding:20px}
.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
.header h1{font-size:1.05rem;font-weight:700;color:white}
.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px}
.metric{background:#161b27;border:1px solid #1e2536;border-radius:10px;padding:14px}
.metric-label{font-size:.7rem;color:#64748b;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px}
.metric-value{font-size:1.4rem;font-weight:700;color:white;margin-bottom:4px}
.metric-change{font-size:.72rem}
.up{color:#4ade80}.down{color:#f87171}
.charts{display:grid;grid-template-columns:2fr 1fr;gap:10px;margin-bottom:16px}
.chart-box{background:#161b27;border:1px solid #1e2536;border-radius:10px;padding:14px;min-height:120px}
.chart-title{font-size:.72rem;color:#64748b;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px}
.chart-placeholder{height:80px;background:repeating-linear-gradient(90deg,#1e40af22 0,#1e40af22 8%,transparent 8%,transparent 12.5%);border-radius:6px;display:flex;align-items:flex-end;gap:3px;padding:0 8px 8px;overflow:hidden}
.bar{background:linear-gradient(180deg,#3b82f6,#1e40af);border-radius:3px 3px 0 0;width:100%}
table{width:100%;border-collapse:collapse;background:#161b27;border-radius:10px;overflow:hidden;border:1px solid #1e2536}
thead tr{background:#1e2536}
th,td{padding:8px 12px;text-align:left;font-size:.78rem}
th{color:#64748b;text-transform:uppercase;letter-spacing:.06em;font-weight:600}
td{color:#cbd5e1;border-top:1px solid #1e253688}
@media(max-width:600px){.metrics{grid-template-columns:1fr 1fr}.sidebar{display:none}.charts{grid-template-columns:1fr}}</style></head><body>
<div class="sidebar">
  <div class="logo">⚡ Analytics</div>
  <div class="nav-item active">📊 Dashboard</div>
  <div class="nav-item">📈 Reports</div>
  <div class="nav-item">👥 Users</div>
  <div class="nav-item">⚙️ Settings</div>
</div>
<div class="main">
  <div class="header"><h1>Overview</h1><span style="color:#64748b;font-size:.78rem">Last 30 days</span></div>
  <div class="metrics">
    <div class="metric"><div class="metric-label">Revenue</div><div class="metric-value">$48.2k</div><div class="metric-change up">↑ 12.5%</div></div>
    <div class="metric"><div class="metric-label">Orders</div><div class="metric-value">1,284</div><div class="metric-change up">↑ 8.1%</div></div>
    <div class="metric"><div class="metric-label">Users</div><div class="metric-value">9,340</div><div class="metric-change down">↓ 2.3%</div></div>
    <div class="metric"><div class="metric-label">Bounce</div><div class="metric-value">34%</div><div class="metric-change up">↑ 1.4%</div></div>
  </div>
  <div class="charts">
    <div class="chart-box"><div class="chart-title">Revenue Trend</div><div class="chart-placeholder"><div class="bar" style="height:55%"></div><div class="bar" style="height:70%"></div><div class="bar" style="height:45%"></div><div class="bar" style="height:80%"></div><div class="bar" style="height:65%"></div><div class="bar" style="height:90%"></div><div class="bar" style="height:75%"></div></div></div>
    <div class="chart-box"><div class="chart-title">Traffic Sources</div><div style="padding-top:8px;display:grid;gap:7px"><div style="display:flex;justify-content:space-between;font-size:.75rem"><span style="color:#94a3b8">Organic</span><span style="color:#60a5fa;font-weight:600">42%</span></div><div style="height:4px;background:#1e2536;border-radius:2px"><div style="height:4px;width:42%;background:#3b82f6;border-radius:2px"></div></div><div style="display:flex;justify-content:space-between;font-size:.75rem"><span style="color:#94a3b8">Direct</span><span style="color:#a78bfa;font-weight:600">28%</span></div><div style="height:4px;background:#1e2536;border-radius:2px"><div style="height:4px;width:28%;background:#8b5cf6;border-radius:2px"></div></div><div style="display:flex;justify-content:space-between;font-size:.75rem"><span style="color:#94a3b8">Referral</span><span style="color:#34d399;font-weight:600">30%</span></div><div style="height:4px;background:#1e2536;border-radius:2px"><div style="height:4px;width:30%;background:#10b981;border-radius:2px"></div></div></div></div>
  </div>
  <table>
    <thead><tr><th>Name</th><th>Status</th><th>Amount</th><th>Date</th></tr></thead>
    <tbody>
      <tr><td>Rina Dewi</td><td><span style="background:#16a34a22;color:#4ade80;padding:2px 8px;border-radius:20px;font-size:.7rem">Paid</span></td><td>$240</td><td>Mar 7</td></tr>
      <tr><td>Budi Santoso</td><td><span style="background:#ca8a0422;color:#fbbf24;padding:2px 8px;border-radius:20px;font-size:.7rem">Pending</span></td><td>$85</td><td>Mar 6</td></tr>
      <tr><td>Lena Kim</td><td><span style="background:#16a34a22;color:#4ade80;padding:2px 8px;border-radius:20px;font-size:.7rem">Paid</span></td><td>$530</td><td>Mar 5</td></tr>
      <tr><td>Alex Tran</td><td><span style="background:#dc262622;color:#f87171;padding:2px 8px;border-radius:20px;font-size:.7rem">Failed</span></td><td>$120</td><td>Mar 4</td></tr>
    </tbody>
  </table>
</div>
</body></html>`,
  },
];

export const JS_PROJECTS: ProjectIdea[] = [
  {
    id: 'js-todo-list',
    rarity: 'common',
    pullRate: 40,
    title: { en: 'To-Do List App', id: 'Aplikasi Daftar Tugas' },
    tagline: {
      en: 'A working task manager where you can add, complete, and delete tasks — and all data survives a page refresh.',
      id: 'Manajer tugas yang berfungsi di mana kamu bisa menambah, menyelesaikan, dan menghapus tugas — dan semua data bertahan setelah halaman di-refresh.',
    },
    requirements: [
      {
        en: 'Typing a task and pressing Enter (or clicking Add) makes it appear in the list immediately — no page reload.',
        id: 'Mengetik tugas dan menekan Enter (atau mengklik Tambah) membuatnya langsung muncul di daftar — tidak ada reload halaman.',
      },
      {
        en: 'Clicking a task crosses it out and marks it as done — clicking it again unchecks it.',
        id: 'Mengklik tugas mencoretnya dan menandainya sebagai selesai — mengkliknya lagi membatalkan centang.',
      },
      {
        en: 'Each task has a delete button. Pressing it removes that specific task from the list.',
        id: 'Setiap tugas memiliki tombol hapus. Menekannya menghapus tugas spesifik tersebut dari daftar.',
      },
      {
        en: 'If you close the browser tab and reopen the page, all previously added tasks are still there — none are lost.',
        id: 'Jika kamu menutup tab browser dan membuka halaman kembali, semua tugas yang sebelumnya ditambahkan masih ada — tidak ada yang hilang.',
      },
      {
        en: 'A summary line shows how many tasks are pending out of the total — for example "3 of 7 remaining".',
        id: 'Baris ringkasan menampilkan berapa banyak tugas yang tertunda dari total — misalnya "3 dari 7 tersisa".',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>TodoApp</title><style>*{margin:0;box-sizing:border-box}body{background:#f5f3ef;min-height:100vh;display:flex;align-items:flex-start;justify-content:center;padding:32px 16px;font-family:'Segoe UI',sans-serif}.app{width:360px}.header{margin-bottom:20px}.title{font-size:1.6rem;font-weight:800;color:#111;display:flex;align-items:center;gap:8px}.subtitle{font-size:.85rem;color:#9ca3af;margin-top:3px}.input-row{display:flex;gap:8px;margin-bottom:16px}.input-row input{flex:1;padding:10px 14px;border:2px solid #e5e7eb;border-radius:10px;font-size:.9rem;outline:none;background:white;transition:border-color .2s}.input-row input:focus{border-color:#111}.btn-add{padding:10px 16px;background:#111;color:white;border:none;border-radius:10px;font-weight:600;font-size:.9rem;cursor:pointer;white-space:nowrap}.filters{display:flex;gap:6px;margin-bottom:14px}.filter-btn{padding:4px 12px;border-radius:20px;font-size:.78rem;font-weight:600;border:none;cursor:pointer;background:#f0ebe3;color:#6b7280}.filter-btn.active{background:#111;color:white}.list{display:grid;gap:8px;margin-bottom:16px}.item{display:flex;align-items:center;gap:10px;background:white;border-radius:10px;padding:10px 12px;box-shadow:0 1px 4px rgba(0,0,0,.06)}.check{width:20px;height:20px;border-radius:50%;border:2px solid #d1d5db;flex-shrink:0;display:flex;align-items:center;justify-content:center;cursor:pointer}.check.done{background:#111;border-color:#111;color:white;font-size:.65rem}.item-text{flex:1;font-size:.9rem;color:#111}.item-text.done{text-decoration:line-through;color:#9ca3af}.del-btn{color:#d1d5db;font-size:.8rem;cursor:pointer;font-weight:700;line-height:1}.del-btn:hover{color:#ef4444}.summary{font-size:.78rem;color:#9ca3af;text-align:center}</style></head><body>
<div class="app">
  <div class="header"><div class="title">✅ My Tasks</div><div class="subtitle">3 of 5 remaining</div></div>
  <div class="input-row"><input placeholder="Add a new task and press Enter..." value=""><button class="btn-add">Add</button></div>
  <div class="filters"><button class="filter-btn active">All</button><button class="filter-btn">Active</button><button class="filter-btn">Done</button></div>
  <div class="list">
    <div class="item"><div class="check">✓</div><span class="item-text done">Buy groceries</span><span class="del-btn">×</span></div>
    <div class="item"><div class="check done">✓</div><span class="item-text done">Read chapter 4</span><span class="del-btn">×</span></div>
    <div class="item"><div class="check"></div><span class="item-text">Review pull request #42</span><span class="del-btn">×</span></div>
    <div class="item"><div class="check"></div><span class="item-text">Write project documentation</span><span class="del-btn">×</span></div>
    <div class="item"><div class="check"></div><span class="item-text">Fix navbar on mobile</span><span class="del-btn">×</span></div>
  </div>
  <div class="summary">Tasks persist in localStorage — refresh the page and they'll still be here</div>
</div>
</body></html>`,
  },

  {
    id: 'js-quiz-app',
    rarity: 'uncommon',
    pullRate: 25,
    title: { en: 'Interactive Quiz App', id: 'Aplikasi Kuis Interaktif' },
    tagline: {
      en: 'A 5-question multiple-choice quiz with instant answer feedback, a score tracker, and a results screen.',
      id: 'Kuis pilihan ganda 5 pertanyaan dengan umpan balik jawaban instan, pelacak skor, dan layar hasil.',
    },
    requirements: [
      {
        en: 'One question is shown at a time — the user cannot see the next question until they have answered the current one.',
        id: 'Satu pertanyaan ditampilkan pada satu waktu — pengguna tidak dapat melihat pertanyaan berikutnya sampai mereka menjawab yang sekarang.',
      },
      {
        en: 'After selecting an answer, the choices turn green or red to reveal which was correct — even if the user picked wrong.',
        id: 'Setelah memilih jawaban, pilihan berubah menjadi hijau atau merah untuk mengungkapkan mana yang benar — bahkan jika pengguna salah memilih.',
      },
      {
        en: 'A progress indicator (e.g. "Question 3 of 5") tells the user exactly how far through the quiz they are.',
        id: 'Indikator kemajuan (misalnya "Pertanyaan 3 dari 5") memberi tahu pengguna seberapa jauh mereka telah melewati kuis.',
      },
      {
        en: 'After the final question, a results screen appears showing the final score with a short performance message tailored to that score.',
        id: 'Setelah pertanyaan terakhir, layar hasil muncul menampilkan skor akhir dengan pesan performa singkat yang disesuaikan dengan skor tersebut.',
      },
      {
        en: 'A "Play Again" button on the results screen resets everything — back to question 1, score at 0.',
        id: 'Tombol "Main Lagi" pada layar hasil mereset segalanya — kembali ke pertanyaan 1, skor di 0.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>JS Quiz</title><style>*{margin:0;box-sizing:border-box}body{background:#0f1117;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;font-family:'Segoe UI',sans-serif}.card{width:400px;background:#161b27;border-radius:20px;padding:28px;border:1px solid #1e2536}.progress-bar-wrap{height:4px;background:#1e2536;border-radius:2px;margin-bottom:20px;overflow:hidden}.progress-bar{height:100%;width:60%;background:linear-gradient(90deg,#6366f1,#a855f7);border-radius:2px}.meta{display:flex;justify-content:space-between;font-size:.75rem;color:#64748b;margin-bottom:16px}.q-num{font-weight:600;color:#94a3b8}.score-badge{background:#6366f122;color:#818cf8;padding:2px 10px;border-radius:20px;font-weight:600}.question{font-size:1.05rem;font-weight:600;color:white;line-height:1.5;margin-bottom:20px}.options{display:grid;gap:10px;margin-bottom:20px}.option{padding:12px 16px;border-radius:10px;border:2px solid #1e2536;color:#94a3b8;font-size:.88rem;cursor:pointer;transition:all .15s;text-align:left;background:transparent}.option:hover{border-color:#6366f1;color:white}.option.correct{border-color:#22c55e;background:#16a34a22;color:#4ade80}.option.wrong{border-color:#ef4444;background:#dc262622;color:#f87171}.option.reveal{border-color:#22c55e;background:#16a34a22;color:#4ade80}.feedback{padding:12px 16px;border-radius:10px;font-size:.85rem;margin-bottom:16px;background:#16a34a22;border:1px solid #22c55e44;color:#4ade80}.btn{width:100%;padding:12px;background:linear-gradient(135deg,#6366f1,#a855f7);color:white;border:none;border-radius:10px;font-weight:700;font-size:.9rem;cursor:pointer}</style></head><body>
<div class="card">
  <div class="progress-bar-wrap"><div class="progress-bar"></div></div>
  <div class="meta"><span class="q-num">Question 3 of 5</span><span class="score-badge">Score: 2</span></div>
  <div class="question">Which CSS property controls the space between an element's content and its border?</div>
  <div class="options">
    <button class="option wrong">margin</button>
    <button class="option correct">padding</button>
    <button class="option reveal">border-spacing</button>
    <button class="option">gap</button>
  </div>
  <div class="feedback">✓ Correct! <strong>padding</strong> creates space inside the element. <strong>margin</strong> creates space outside.</div>
  <button class="btn">Next Question →</button>
</div>
</body></html>`,
  },

  {
    id: 'js-color-palette',
    rarity: 'rare',
    pullRate: 18,
    title: { en: 'Color Palette Generator', id: 'Generator Palet Warna' },
    tagline: {
      en: 'An app that generates 5-color palettes, lets you lock favorites, and copies hex codes on click.',
      id: 'Aplikasi yang menghasilkan 5 palet warna, membiarkanmu mengunci favorit, dan menyalin kode hex dengan klik.',
    },
    requirements: [
      {
        en: 'Five color swatches fill the screen on load, each showing its hex code as readable text on top of the swatch.',
        id: 'Lima swatch warna mengisi layar saat load, masing-masing menampilkan kode hex-nya sebagai teks yang mudah dibaca di atas swatch.',
      },
      {
        en: 'Clicking "Generate" replaces all unlocked swatches with new random colors — the colors actually change visibly.',
        id: 'Mengklik "Hasilkan" mengganti semua swatch yang tidak dikunci dengan warna acak baru — warna benar-benar berubah secara terlihat.',
      },
      {
        en: 'Each swatch has a lock icon. Locked swatches keep their color when Generate is pressed; unlocked ones change.',
        id: 'Setiap swatch memiliki ikon kunci. Swatch yang dikunci mempertahankan warnanya ketika Hasilkan ditekan; yang tidak dikunci berubah.',
      },
      {
        en: 'Clicking a swatch copies its hex code to the clipboard and briefly shows a "Copied!" confirmation directly on the swatch.',
        id: 'Mengklik swatch menyalin kode hex-nya ke clipboard dan sebentar menampilkan konfirmasi "Disalin!" langsung pada swatch.',
      },
      {
        en: 'The hex text on each swatch is automatically black or white — whichever is more readable against that background color.',
        id: 'Teks hex pada setiap swatch secara otomatis hitam atau putih — mana pun yang lebih mudah dibaca terhadap warna latar belakang tersebut.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Palette Generator</title><style>*{margin:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:#f5f3ef;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:20px}
.header{text-align:center}.header h1{font-size:1.4rem;font-weight:800;color:#111;margin-bottom:4px}.header p{font-size:.85rem;color:#9ca3af}
.palette{display:flex;height:260px;width:100%;max-width:500px;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.12)}
.swatch{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:14px;gap:6px;cursor:pointer;position:relative;transition:flex .2s}.swatch:hover{flex:1.4}
.hex{font-size:.72rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.lock{font-size:.9rem;opacity:.7;cursor:pointer}
.controls{display:flex;gap:10px;width:100%;max-width:500px}
.btn-gen{flex:1;padding:12px;background:#111;color:white;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:.9rem;transition:background .2s}.btn-gen:hover{background:#e44d26}
.btn-copy-all{padding:12px 20px;border:2px solid #e5e7eb;background:white;border-radius:10px;font-weight:600;cursor:pointer;font-size:.85rem}</style></head><body>
<div class="header"><h1>🎨 Palette Generator</h1><p>Click any swatch to copy · Lock colors you love</p></div>
<div class="palette">
  <div class="swatch" style="background:#e9d5ff"><span class="hex" style="color:#4a0080">#E9D5FF</span><span class="lock">🔒</span></div>
  <div class="swatch" style="background:#c4b5fd"><span class="hex" style="color:#2e1065">#C4B5FD</span><span class="lock" style="opacity:.3">🔓</span></div>
  <div class="swatch" style="background:#818cf8"><span class="hex" style="color:white">#818CF8</span><span class="lock" style="opacity:.3">🔓</span></div>
  <div class="swatch" style="background:#4f46e5"><span class="hex" style="color:white">#4F46E5</span><span class="lock">🔒</span></div>
  <div class="swatch" style="background:#1e1b4b"><span class="hex" style="color:#c4b5fd">#1E1B4B</span><span class="lock" style="opacity:.3">🔓</span></div>
</div>
<div class="controls">
  <button class="btn-gen">✦ Generate New Palette</button>
  <button class="btn-copy-all">Export CSS</button>
</div>
</body></html>`,
  },

  {
    id: 'js-markdown-previewer',
    rarity: 'epic',
    pullRate: 12,
    title: { en: 'Live Markdown Previewer', id: 'Pratinjau Markdown Langsung' },
    tagline: {
      en: 'A split-pane editor: write Markdown on the left, see the rendered HTML result update live on the right.',
      id: 'Editor split-pane: tulis Markdown di kiri, lihat hasil HTML yang dirender diperbarui langsung di kanan.',
    },
    requirements: [
      {
        en: 'The screen is split into two equal halves — a write area on the left and a preview area on the right.',
        id: 'Layar dibagi menjadi dua bagian yang sama — area tulis di kiri dan area pratinjau di kanan.',
      },
      {
        en: 'Every keystroke in the write area instantly updates the preview — there is no delay or submit button.',
        id: 'Setiap penekanan tombol di area tulis langsung memperbarui pratinjau — tidak ada penundaan atau tombol kirim.',
      },
      {
        en: 'The preview correctly renders headings, bold text, italic text, and links from the Markdown you type.',
        id: 'Pratinjau dengan benar merender judul, teks tebal, teks miring, dan tautan dari Markdown yang kamu ketik.',
      },
      {
        en: 'A small toolbar above the write area has Bold, Italic, and Link buttons — clicking one inserts the correct Markdown syntax at the cursor.',
        id: 'Toolbar kecil di atas area tulis memiliki tombol Bold, Italic, dan Link — mengklik satu menyisipkan sintaks Markdown yang benar di posisi kursor.',
      },
      {
        en: 'A live word count is displayed and updates with each keystroke — no need to finish typing to see it.',
        id: 'Jumlah kata langsung ditampilkan dan diperbarui dengan setiap penekanan tombol — tidak perlu selesai mengetik untuk melihatnya.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Markdown Previewer</title><style>*{margin:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:#0f1117;color:#e2e8f0;height:100vh;display:flex;flex-direction:column;overflow:hidden}
.topbar{background:#161b27;border-bottom:1px solid #1e2536;padding:10px 16px;display:flex;justify-content:space-between;align-items:center}
.topbar-title{font-weight:700;font-size:.9rem;color:white}.word-count{font-size:.75rem;color:#64748b}
.toolbar{display:flex;gap:6px;padding:6px 16px;background:#12151f;border-bottom:1px solid #1e2536}
.tb-btn{padding:4px 10px;border-radius:6px;border:1px solid #1e2536;background:transparent;color:#94a3b8;font-size:.78rem;font-weight:600;cursor:pointer;font-family:monospace}.tb-btn:hover{background:#1e2536;color:white}
.panes{display:flex;flex:1;overflow:hidden}
.pane{flex:1;display:flex;flex-direction:column;overflow:hidden}
.pane-header{padding:6px 14px;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#475569;background:#12151f;border-bottom:1px solid #1e2536}
.editor{flex:1;padding:16px;background:#0f1117;color:#e2e8f0;font-family:'Fira Code',monospace;font-size:.82rem;line-height:1.7;resize:none;border:none;outline:none;border-right:1px solid #1e2536}
.preview{flex:1;padding:16px 20px;background:#0f1117;overflow-y:auto;font-size:.88rem;line-height:1.7}
.preview h1{font-size:1.4rem;font-weight:800;color:white;margin:0 0 10px;border-bottom:1px solid #1e2536;padding-bottom:8px}
.preview h2{font-size:1.1rem;font-weight:700;color:#e2e8f0;margin:16px 0 8px}
.preview p{color:#94a3b8;margin-bottom:10px}
.preview strong{color:#e2e8f0}
.preview a{color:#818cf8;text-decoration:none}
.preview code{background:#1e2536;padding:2px 6px;border-radius:4px;font-family:monospace;font-size:.82rem;color:#a78bfa}</style></head><body>
<div class="topbar"><span class="topbar-title">✦ MarkdownLive</span><span class="word-count">47 words · 312 chars</span></div>
<div class="toolbar">
  <button class="tb-btn">B</button>
  <button class="tb-btn"><i>I</i></button>
  <button class="tb-btn">🔗 Link</button>
  <button class="tb-btn"># H1</button>
  <button class="tb-btn">## H2</button>
  <div style="flex:1"></div>
  <button class="tb-btn" style="color:#4ade80;border-color:#16a34a44">Copy HTML</button>
</div>
<div class="panes">
  <div class="pane">
    <div class="pane-header">✎ Markdown</div>
    <textarea class="editor"># Hello, Markdown!

This is a **live preview** of your Markdown. Every keystroke you type on the *left* instantly renders as HTML on the **right**.

## What it supports

- **Bold** with double asterisks
- *Italic* with single asterisks  
- [Links](https://example.com) with bracket syntax
- Inline \`code\` with backticks

Start editing to see the magic ✨</textarea>
  </div>
  <div class="pane">
    <div class="pane-header">👁 Preview</div>
    <div class="preview">
      <h1>Hello, Markdown!</h1>
      <p>This is a <strong>live preview</strong> of your Markdown. Every keystroke you type on the <em>left</em> instantly renders as HTML on the <strong>right</strong>.</p>
      <h2>What it supports</h2>
      <p>• <strong>Bold</strong> with double asterisks<br>• <em>Italic</em> with single asterisks<br>• <a href="#">Links</a> with bracket syntax<br>• Inline <code>code</code> with backticks</p>
      <p>Start editing to see the magic ✨</p>
    </div>
  </div>
</div>
</body></html>`,
  },

  {
    id: 'js-weather-dashboard',
    rarity: 'legendary',
    pullRate: 5,
    title: { en: 'Mini Weather Dashboard', id: 'Dashboard Cuaca Mini' },
    tagline: {
      en: 'A real weather dashboard that fetches live data from the Open-Meteo API — no API key required.',
      id: 'Dashboard cuaca nyata yang mengambil data langsung dari Open-Meteo API — tidak perlu API key.',
    },
    requirements: [
      {
        en: 'When the page loads, it asks for the user\'s location. If granted, the dashboard shows current weather for their exact position.',
        id: 'Saat halaman dimuat, halaman meminta lokasi pengguna. Jika diberikan, dashboard menampilkan cuaca terkini untuk posisi mereka yang tepat.',
      },
      {
        en: 'The current conditions panel shows the temperature, a weather condition label (e.g. "Partly Cloudy"), and wind speed.',
        id: 'Panel kondisi saat ini menampilkan suhu, label kondisi cuaca (misalnya "Sebagian Berawan"), dan kecepatan angin.',
      },
      {
        en: 'A 7-day forecast strip displays the next seven days — each day shows a date, a weather icon or emoji, and the high/low temperatures.',
        id: 'Strip prakiraan 7 hari menampilkan tujuh hari ke depan — setiap hari menampilkan tanggal, ikon atau emoji cuaca, dan suhu tertinggi/terendah.',
      },
      {
        en: 'A search box lets a user type any city name and switch the dashboard to show weather for that city instead.',
        id: 'Kotak pencarian memungkinkan pengguna mengetik nama kota mana pun dan mengalihkan dashboard untuk menampilkan cuaca untuk kota tersebut.',
      },
      {
        en: 'If the API call fails or location is denied, a clear message explains what happened and suggests what the user can try next.',
        id: 'Jika panggilan API gagal atau lokasi ditolak, pesan yang jelas menjelaskan apa yang terjadi dan menyarankan apa yang dapat dicoba pengguna selanjutnya.',
      },
    ],
    exampleHtml: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>WeatherNow</title><style>*{margin:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);min-height:100vh;padding:24px;color:white}
.app{max-width:480px;margin:0 auto}
.search-bar{display:flex;gap:8px;margin-bottom:24px}
.search-bar input{flex:1;padding:10px 16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:10px;color:white;font-size:.9rem;outline:none}
.search-bar input::placeholder{color:rgba(255,255,255,.4)}
.search-bar button{padding:10px 16px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.2);border-radius:10px;color:white;cursor:pointer;font-size:.85rem}
.current{background:rgba(255,255,255,.08);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:28px;margin-bottom:16px}
.location{font-size:.85rem;color:rgba(255,255,255,.6);margin-bottom:4px;display:flex;align-items:center;gap:6px}
.city{font-size:1.6rem;font-weight:800;margin-bottom:20px}
.main-temp{display:flex;align-items:center;justify-content:space-between}
.temp-num{font-size:5rem;font-weight:200;line-height:1}
.temp-unit{font-size:2rem;color:rgba(255,255,255,.5);align-self:flex-start;margin-top:8px}
.condition{font-size:1.1rem;color:rgba(255,255,255,.8);margin-top:8px}
.weather-icon{font-size:5rem}
.meta{display:flex;gap:20px;margin-top:20px;padding-top:20px;border-top:1px solid rgba(255,255,255,.1)}
.meta-item{font-size:.8rem;color:rgba(255,255,255,.6)}.meta-item strong{display:block;font-size:1rem;color:white;font-weight:600;margin-bottom:2px}
.forecast-title{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:rgba(255,255,255,.4);margin-bottom:10px}
.forecast{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:16px;display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.day{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:8px}
.day.today{background:rgba(255,255,255,.1)}
.day-name{font-size:.65rem;color:rgba(255,255,255,.5);font-weight:600}
.day-icon{font-size:1.3rem}
.day-hi{font-size:.78rem;font-weight:700}
.day-lo{font-size:.72rem;color:rgba(255,255,255,.4)}</style></head><body>
<div class="app">
  <div class="search-bar">
    <input placeholder="Search city..." value="Jakarta">
    <button>Search</button>
  </div>
  <div class="current">
    <div class="location">📍 Indonesia</div>
    <div class="city">Jakarta</div>
    <div class="main-temp">
      <div><div style="display:flex;align-items:flex-start"><span class="temp-num">31</span><span class="temp-unit">°C</span></div><div class="condition">⛅ Partly Cloudy</div></div>
      <div class="weather-icon">⛅</div>
    </div>
    <div class="meta">
      <div class="meta-item"><strong>28°C</strong>Feels like</div>
      <div class="meta-item"><strong>18 km/h</strong>Wind</div>
      <div class="meta-item"><strong>75%</strong>Humidity</div>
      <div class="meta-item"><strong>8 UV</strong>UV Index</div>
    </div>
  </div>
  <div class="forecast-title">7-Day Forecast</div>
  <div class="forecast">
    <div class="day today"><div class="day-name">TODAY</div><div class="day-icon">⛅</div><div class="day-hi">31°</div><div class="day-lo">24°</div></div>
    <div class="day"><div class="day-name">TUE</div><div class="day-icon">🌧</div><div class="day-hi">28°</div><div class="day-lo">22°</div></div>
    <div class="day"><div class="day-name">WED</div><div class="day-icon">⛈</div><div class="day-hi">26°</div><div class="day-lo">21°</div></div>
    <div class="day"><div class="day-name">THU</div><div class="day-icon">🌦</div><div class="day-hi">29°</div><div class="day-lo">23°</div></div>
    <div class="day"><div class="day-name">FRI</div><div class="day-icon">☀️</div><div class="day-hi">33°</div><div class="day-lo">25°</div></div>
    <div class="day"><div class="day-name">SAT</div><div class="day-icon">☀️</div><div class="day-hi">34°</div><div class="day-lo">26°</div></div>
    <div class="day"><div class="day-name">SUN</div><div class="day-icon">⛅</div><div class="day-hi">30°</div><div class="day-lo">23°</div></div>
  </div>
</div>
</body></html>`,
  },
];

export const PROJECTS_BY_CATEGORY: Record<'HTML' | 'CSS' | 'JavaScript', ProjectIdea[]> = {
  HTML: HTML_PROJECTS,
  CSS: CSS_PROJECTS,
  JavaScript: JS_PROJECTS,
};

export function pullProject(category: 'HTML' | 'CSS' | 'JavaScript'): ProjectIdea {
  const pool = PROJECTS_BY_CATEGORY[category];
  const rand = Math.random() * 100;
  let cumulative = 0;
  for (const project of pool) {
    cumulative += project.pullRate;
    if (rand < cumulative) return project;
  }
  return pool[pool.length - 1];
}

const GACHA_STORAGE_PREFIX = 'webdevlearn_gacha_';
const GACHA_REROLLS_PREFIX = 'webdevlearn_gacha_rerolls_';
export const MAX_REROLLS = 2;

export function getSavedProject(category: string): ProjectIdea | null {
  try {
    const raw = localStorage.getItem(GACHA_STORAGE_PREFIX + category);
    if (!raw) return null;
    const id = JSON.parse(raw) as string;
    const all = [...HTML_PROJECTS, ...CSS_PROJECTS, ...JS_PROJECTS];
    return all.find(p => p.id === id) ?? null;
  } catch {
    return null;
  }
}

export function saveProject(category: string, project: ProjectIdea) {
  localStorage.setItem(GACHA_STORAGE_PREFIX + category, JSON.stringify(project.id));
}

export function getRerollsUsed(category: string): number {
  try {
    const raw = localStorage.getItem(GACHA_REROLLS_PREFIX + category);
    return raw ? parseInt(raw, 10) : 0;
  } catch { return 0; }
}

export function incrementRerolls(category: string): number {
  const next = getRerollsUsed(category) + 1;
  localStorage.setItem(GACHA_REROLLS_PREFIX + category, String(next));
  return next;
}
