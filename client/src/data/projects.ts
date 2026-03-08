import type { BiText } from '@/lib/i18n';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface ProjectIdea {
  id: string;
  rarity: Rarity;
  pullRate: number;
  title: BiText;
  tagline: BiText;
  steps: BiText[];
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
      en: 'Build a profile card for yourself (or a fictional character) using only HTML.',
      id: 'Buat kartu profil untuk dirimu sendiri (atau karakter fiktif) menggunakan HTML saja.',
    },
    steps: [
      {
        en: 'Set up the full HTML skeleton with proper <!DOCTYPE>, <html>, <head>, and <body> tags.',
        id: 'Siapkan kerangka HTML lengkap dengan <!DOCTYPE>, <html>, <head>, dan <body> yang benar.',
      },
      {
        en: 'Create a <header> with an <h1> for the name and a <p> for the tagline or job title.',
        id: 'Buat <header> dengan <h1> untuk nama dan <p> untuk tagline atau jabatan.',
      },
      {
        en: 'Add a <main> section with a short bio paragraph and an <img> for the profile picture (can be a placeholder URL).',
        id: 'Tambahkan bagian <main> dengan paragraf bio singkat dan <img> untuk foto profil (bisa URL placeholder).',
      },
      {
        en: 'Use an unordered list (<ul>) to display a "Skills" section with at least 5 items.',
        id: 'Gunakan list tak berurutan (<ul>) untuk menampilkan bagian "Keahlian" dengan minimal 5 item.',
      },
      {
        en: 'Close with a <footer> containing anchor links (<a>) to fictional social profiles.',
        id: 'Tutup dengan <footer> berisi tautan anchor (<a>) ke profil media sosial fiktif.',
      },
    ],
  },
  {
    id: 'html-recipe-page',
    rarity: 'uncommon',
    pullRate: 25,
    title: { en: 'Recipe Page', id: 'Halaman Resep' },
    tagline: {
      en: 'Build a complete recipe page for your favorite dish with ingredients and numbered steps.',
      id: 'Buat halaman resep lengkap untuk hidangan favoritmu dengan bahan dan langkah bernomor.',
    },
    steps: [
      {
        en: 'Create the document structure and give the page a meaningful <title> in the <head>.',
        id: 'Buat struktur dokumen dan beri halaman <title> yang bermakna di dalam <head>.',
      },
      {
        en: 'Build a <header> with the recipe name as <h1> and a short description as <p>. Add an <img> of the dish.',
        id: 'Buat <header> dengan nama resep sebagai <h1> dan deskripsi singkat sebagai <p>. Tambahkan <img> hidangan.',
      },
      {
        en: 'Create an "Ingredients" section using <section> and an unordered list (<ul>) with every ingredient.',
        id: 'Buat bagian "Bahan-bahan" menggunakan <section> dan list tak berurutan (<ul>) dengan setiap bahan.',
      },
      {
        en: 'Create a "Steps" section using an ordered list (<ol>) so instructions are automatically numbered.',
        id: 'Buat bagian "Langkah-langkah" menggunakan list berurutan (<ol>) agar instruksi otomatis bernomor.',
      },
      {
        en: 'Add a <blockquote> "Chef\'s Tips" section at the bottom with at least two useful cooking tips.',
        id: 'Tambahkan bagian <blockquote> "Tips Koki" di bagian bawah dengan minimal dua tips memasak yang berguna.',
      },
    ],
  },
  {
    id: 'html-photo-gallery',
    rarity: 'rare',
    pullRate: 18,
    title: { en: 'Themed Photo Gallery', id: 'Galeri Foto Bertema' },
    tagline: {
      en: 'Build a photo gallery page that groups images into themed collections with proper semantic structure.',
      id: 'Buat halaman galeri foto yang mengelompokkan gambar ke dalam koleksi bertema dengan struktur semantik yang benar.',
    },
    steps: [
      {
        en: 'Plan 3 themed sections (e.g. Nature, Cities, Food) — each gets its own <section> with an <h2> heading.',
        id: 'Rencanakan 3 bagian bertema (misalnya Alam, Kota, Makanan) — masing-masing mendapat <section> sendiri dengan judul <h2>.',
      },
      {
        en: 'Wrap each image in a <figure> element and add a <figcaption> that describes the image.',
        id: 'Bungkus setiap gambar dalam elemen <figure> dan tambahkan <figcaption> yang mendeskripsikan gambar.',
      },
      {
        en: 'Build a <nav> at the top with anchor links that jump to each section using id attributes.',
        id: 'Buat <nav> di bagian atas dengan tautan anchor yang melompat ke setiap bagian menggunakan atribut id.',
      },
      {
        en: 'Write descriptive alt text for every single <img> — imagine explaining it to someone who can\'t see it.',
        id: 'Tulis teks alt deskriptif untuk setiap <img> — bayangkan menjelaskannya kepada seseorang yang tidak bisa melihatnya.',
      },
      {
        en: 'Add an <aside> with a short paragraph about the theme or photography tips, placed next to one section.',
        id: 'Tambahkan <aside> dengan paragraf singkat tentang tema atau tips fotografi, ditempatkan di sebelah salah satu bagian.',
      },
    ],
  },
  {
    id: 'html-restaurant-menu',
    rarity: 'epic',
    pullRate: 12,
    title: { en: 'Restaurant Menu', id: 'Menu Restoran' },
    tagline: {
      en: 'Build a full menu page for a fictional restaurant — appetizers, mains, desserts, and a reservation form.',
      id: 'Buat halaman menu lengkap untuk restoran fiktif — pembuka, menu utama, dessert, dan formulir reservasi.',
    },
    steps: [
      {
        en: 'Design a <header> for the restaurant with the name, logo (emoji or image), and a one-line tagline.',
        id: 'Rancang <header> untuk restoran dengan nama, logo (emoji atau gambar), dan tagline satu baris.',
      },
      {
        en: 'Create three <section> elements for Appetizers, Main Course, and Desserts — each with its own <h2>.',
        id: 'Buat tiga elemen <section> untuk Pembuka, Menu Utama, dan Dessert — masing-masing dengan <h2> sendiri.',
      },
      {
        en: 'Use a description list (<dl>, <dt>, <dd>) inside each section: <dt> for the dish name, <dd> for description and price.',
        id: 'Gunakan description list (<dl>, <dt>, <dd>) di setiap bagian: <dt> untuk nama hidangan, <dd> untuk deskripsi dan harga.',
      },
      {
        en: 'Add an <aside> highlighting "Today\'s Special" with a dish name, price, and a brief description.',
        id: 'Tambahkan <aside> yang menyoroti "Spesial Hari Ini" dengan nama hidangan, harga, dan deskripsi singkat.',
      },
      {
        en: 'At the bottom, add a simple <form> for reservations with name, date, time, and party size inputs plus a submit button.',
        id: 'Di bagian bawah, tambahkan <form> sederhana untuk reservasi dengan input nama, tanggal, waktu, dan jumlah tamu plus tombol submit.',
      },
    ],
  },
  {
    id: 'html-portfolio',
    rarity: 'legendary',
    pullRate: 5,
    title: { en: 'Semantic Portfolio Page', id: 'Halaman Portfolio Semantik' },
    tagline: {
      en: 'Build a multi-section personal portfolio that a real junior developer might actually share. Pure semantic HTML.',
      id: 'Buat portfolio pribadi multi-bagian yang benar-benar bisa dibagikan oleh developer junior. HTML semantik murni.',
    },
    steps: [
      {
        en: 'Build a site-wide <nav> with anchor links to: #about, #projects, #experience, #contact.',
        id: 'Buat <nav> situs dengan tautan anchor ke: #about, #projects, #experience, #contact.',
      },
      {
        en: 'Create a <header> hero section with your name as <h1>, a headline role as <h2>, and a 2-sentence bio.',
        id: 'Buat bagian hero <header> dengan namamu sebagai <h1>, peran headline sebagai <h2>, dan bio 2 kalimat.',
      },
      {
        en: 'Build a "Projects" section with 3 <article> elements, each containing a project title, description, and a link.',
        id: 'Buat bagian "Proyek" dengan 3 elemen <article>, masing-masing berisi judul proyek, deskripsi, dan tautan.',
      },
      {
        en: 'Build an "Experience" section using an <ol> timeline — each <li> is one job/education entry with dates.',
        id: 'Buat bagian "Pengalaman" menggunakan timeline <ol> — setiap <li> adalah satu entri pekerjaan/pendidikan dengan tanggal.',
      },
      {
        en: 'Add a "Contact" section with a <form> (name, email, message, submit) and a <footer> with icon-text social links.',
        id: 'Tambahkan bagian "Kontak" dengan <form> (nama, email, pesan, submit) dan <footer> dengan tautan sosial berikon-teks.',
      },
    ],
  },
];

export const CSS_PROJECTS: ProjectIdea[] = [
  {
    id: 'css-blog-post',
    rarity: 'common',
    pullRate: 40,
    title: { en: 'Styled Blog Post', id: 'Posting Blog Bergaya' },
    tagline: {
      en: 'Take a plain HTML blog post and transform it with CSS to look polished and readable.',
      id: 'Ambil posting blog HTML biasa dan ubah tampilannya dengan CSS agar terlihat rapi dan mudah dibaca.',
    },
    steps: [
      {
        en: 'Set a max-width container (e.g. 720px) centered with margin: 0 auto and comfortable padding.',
        id: 'Atur container max-width (misalnya 720px) yang dipusatkan dengan margin: 0 auto dan padding yang nyaman.',
      },
      {
        en: 'Style all typography: choose a readable font-family, set body font-size to 1.05rem, and line-height to 1.7.',
        id: 'Gaya semua tipografi: pilih font-family yang mudah dibaca, atur body font-size ke 1.05rem, dan line-height ke 1.7.',
      },
      {
        en: 'Give headings distinct visual hierarchy — h1 should be noticeably larger than h2 and h3.',
        id: 'Beri judul hierarki visual yang berbeda — h1 harus terlihat lebih besar dari h2 dan h3.',
      },
      {
        en: 'Style blockquotes with a left border accent, italic text, and a slightly indented background.',
        id: 'Gaya blockquote dengan aksen border kiri, teks miring, dan latar belakang yang sedikit menjorok.',
      },
      {
        en: 'Add a subtle card effect to the whole article: background, border, border-radius, and box-shadow.',
        id: 'Tambahkan efek kartu halus ke seluruh artikel: background, border, border-radius, dan box-shadow.',
      },
    ],
  },
  {
    id: 'css-product-card',
    rarity: 'uncommon',
    pullRate: 25,
    title: { en: 'Product Card Component', id: 'Komponen Kartu Produk' },
    tagline: {
      en: 'Design a product card component like you\'d see in an online shop, complete with hover effects.',
      id: 'Rancang komponen kartu produk seperti yang ada di toko online, lengkap dengan efek hover.',
    },
    steps: [
      {
        en: 'Build the card structure: product image on top, then title, price, rating, and a "Buy Now" button.',
        id: 'Buat struktur kartu: gambar produk di atas, lalu judul, harga, rating, dan tombol "Beli Sekarang".',
      },
      {
        en: 'Add hover effects on the card using transition — try scale(1.03) and an elevated box-shadow.',
        id: 'Tambahkan efek hover pada kartu menggunakan transition — coba scale(1.03) dan box-shadow yang lebih tinggi.',
      },
      {
        en: 'Style the button with a gradient background, rounded corners, and a color shift on :hover.',
        id: 'Gaya tombol dengan latar gradasi, sudut rounded, dan pergeseran warna pada :hover.',
      },
      {
        en: 'Use flexbox to evenly space and align the title, price, and rating inside the card body.',
        id: 'Gunakan flexbox untuk meratakan dan menyelaraskan judul, harga, dan rating di dalam badan kartu.',
      },
      {
        en: 'Add a "Sale" or "New" badge using position: absolute on a small colored span in the top corner of the image.',
        id: 'Tambahkan lencana "Diskon" atau "Baru" menggunakan position: absolute pada span kecil berwarna di sudut atas gambar.',
      },
    ],
  },
  {
    id: 'css-animated-nav',
    rarity: 'rare',
    pullRate: 18,
    title: { en: 'Animated Navigation Bar', id: 'Bilah Navigasi Animasi' },
    tagline: {
      en: 'Build a stylish top navigation bar with smooth CSS animations and a CSS-only dropdown.',
      id: 'Buat bilah navigasi atas yang stylish dengan animasi CSS yang halus dan dropdown hanya dengan CSS.',
    },
    steps: [
      {
        en: 'Create the nav HTML with a logo on the left and 4-5 nav links on the right using flexbox.',
        id: 'Buat HTML nav dengan logo di kiri dan 4-5 tautan nav di kanan menggunakan flexbox.',
      },
      {
        en: 'Style an animated underline on link hover using a ::after pseudo-element with a width transition (0% to 100%).',
        id: 'Gaya garis bawah animasi pada hover tautan menggunakan pseudo-element ::after dengan transisi width (0% ke 100%).',
      },
      {
        en: 'Build a CSS-only dropdown menu for one of the links — show it on :hover using visibility and opacity transitions.',
        id: 'Buat menu dropdown hanya CSS untuk salah satu tautan — tampilkan saat :hover menggunakan transisi visibility dan opacity.',
      },
      {
        en: 'Create a "sticky" effect: add a subtle background and box-shadow to the nav only when the page is scrolled. Use a JS scroll listener to add a CSS class, or use position: sticky.',
        id: 'Buat efek "sticky": tambahkan latar belakang halus dan box-shadow ke nav hanya saat halaman di-scroll. Gunakan JS scroll listener untuk menambahkan kelas CSS, atau gunakan position: sticky.',
      },
      {
        en: 'Add a mobile hamburger icon (CSS only, using spans) that reveals the links vertically on click using a checkbox hack.',
        id: 'Tambahkan ikon hamburger mobile (hanya CSS, menggunakan span) yang menampilkan tautan secara vertikal saat diklik menggunakan trik checkbox.',
      },
    ],
  },
  {
    id: 'css-art-poster',
    rarity: 'epic',
    pullRate: 12,
    title: { en: 'Pure CSS Art Poster', id: 'Poster Seni CSS Murni' },
    tagline: {
      en: 'Create a visual poster using only CSS — no images allowed. Only divs, shapes, gradients, and animations.',
      id: 'Buat poster visual menggunakan hanya CSS — tidak ada gambar yang diizinkan. Hanya div, bentuk, gradien, dan animasi.',
    },
    steps: [
      {
        en: 'Pick a simple scene concept: sunset, city skyline, space, or forest — sketch it out on paper first.',
        id: 'Pilih konsep adegan sederhana: matahari terbenam, cakrawala kota, luar angkasa, atau hutan — buat sketsanya di kertas terlebih dahulu.',
      },
      {
        en: 'Build the background layer using CSS gradients (linear-gradient or radial-gradient) for sky and ground.',
        id: 'Buat lapisan latar belakang menggunakan gradien CSS (linear-gradient atau radial-gradient) untuk langit dan tanah.',
      },
      {
        en: 'Build at least 3 scene elements using only div elements sized and positioned with CSS. Use border-radius for circles and organic shapes.',
        id: 'Buat minimal 3 elemen adegan menggunakan hanya elemen div yang diukur dan diposisikan dengan CSS. Gunakan border-radius untuk lingkaran dan bentuk organik.',
      },
      {
        en: 'Animate one element with @keyframes — a blinking star, a moving cloud, a pulsing sun, or rising bubbles.',
        id: 'Animasikan satu elemen dengan @keyframes — bintang berkelip, awan bergerak, matahari berdenyut, atau gelembung naik.',
      },
      {
        en: 'Add a text title to your poster using absolute positioning, a Google Font, and a text-shadow or mix-blend-mode effect.',
        id: 'Tambahkan judul teks ke poster menggunakan absolute positioning, Google Font, dan efek text-shadow atau mix-blend-mode.',
      },
    ],
  },
  {
    id: 'css-dashboard',
    rarity: 'legendary',
    pullRate: 5,
    title: { en: 'Responsive Dashboard Layout', id: 'Tata Letak Dashboard Responsif' },
    tagline: {
      en: 'Build the complete layout of a data dashboard using CSS Grid and Flexbox — no JavaScript required.',
      id: 'Buat tata letak lengkap dashboard data menggunakan CSS Grid dan Flexbox — tidak perlu JavaScript.',
    },
    steps: [
      {
        en: 'Design the top-level layout: a fixed sidebar (240px) + a main content column using CSS Grid\'s grid-template-columns.',
        id: 'Rancang tata letak tingkat atas: sidebar tetap (240px) + kolom konten utama menggunakan grid-template-columns CSS Grid.',
      },
      {
        en: 'Inside the main column, place a sticky header bar and a scrollable content area using nested grid or flex.',
        id: 'Di dalam kolom utama, tempatkan bilah header sticky dan area konten yang bisa di-scroll menggunakan nested grid atau flex.',
      },
      {
        en: 'Build 4 metric cards in the header area using Flexbox with equal spacing — each shows a number, label, and a change indicator.',
        id: 'Buat 4 kartu metrik di area header menggunakan Flexbox dengan spasi merata — masing-masing menampilkan angka, label, dan indikator perubahan.',
      },
      {
        en: 'Create a chart placeholder area using CSS Grid with a large chart on the left (2/3 width) and a smaller one on the right (1/3).',
        id: 'Buat area placeholder grafik menggunakan CSS Grid dengan grafik besar di kiri (lebar 2/3) dan yang lebih kecil di kanan (1/3).',
      },
      {
        en: 'Add full responsiveness: below 768px, the sidebar collapses to an icon-only strip; below 480px, the grid becomes a single column. Use @media queries only.',
        id: 'Tambahkan responsivitas penuh: di bawah 768px, sidebar menyusut menjadi strip hanya ikon; di bawah 480px, grid menjadi satu kolom. Gunakan hanya @media queries.',
      },
    ],
  },
];

export const JS_PROJECTS: ProjectIdea[] = [
  {
    id: 'js-todo-list',
    rarity: 'common',
    pullRate: 40,
    title: { en: 'To-Do List App', id: 'Aplikasi Daftar Tugas' },
    tagline: {
      en: 'Build a working to-do list where you can add, complete, and delete tasks. Data persists via localStorage.',
      id: 'Buat daftar tugas yang berfungsi di mana kamu bisa menambah, menyelesaikan, dan menghapus tugas. Data tersimpan via localStorage.',
    },
    steps: [
      {
        en: 'Create the HTML: a text input, an "Add Task" button, and an empty <ul> to hold tasks.',
        id: 'Buat HTML: input teks, tombol "Tambah Tugas", dan <ul> kosong untuk menampung tugas.',
      },
      {
        en: 'Write an addTask() function that creates a new <li> with the input text and appends it to the list.',
        id: 'Tulis fungsi addTask() yang membuat <li> baru dengan teks input dan menambahkannya ke daftar.',
      },
      {
        en: 'Add a click listener to each task <li> that toggles a "completed" CSS class (strikethrough text).',
        id: 'Tambahkan click listener ke setiap <li> tugas yang mengaktifkan kelas CSS "completed" (teks dicoret).',
      },
      {
        en: 'Add a "×" delete button to each <li> that removes the element from the DOM when clicked.',
        id: 'Tambahkan tombol hapus "×" ke setiap <li> yang menghapus elemen dari DOM saat diklik.',
      },
      {
        en: 'Save the task list to localStorage as a JSON array on every change. On page load, read localStorage and re-render all saved tasks.',
        id: 'Simpan daftar tugas ke localStorage sebagai array JSON setiap kali ada perubahan. Saat halaman dimuat, baca localStorage dan render ulang semua tugas yang tersimpan.',
      },
    ],
  },
  {
    id: 'js-quiz-app',
    rarity: 'uncommon',
    pullRate: 25,
    title: { en: 'Interactive Quiz App', id: 'Aplikasi Kuis Interaktif' },
    tagline: {
      en: 'Build a 5-question multiple-choice quiz that tracks your score and shows a results screen.',
      id: 'Buat kuis pilihan ganda 5 pertanyaan yang melacak skormu dan menampilkan layar hasil.',
    },
    steps: [
      {
        en: 'Define an array of 5 question objects — each has a question string, an array of 4 choices, and the index of the correct answer.',
        id: 'Definisikan array 5 objek pertanyaan — masing-masing memiliki string pertanyaan, array 4 pilihan, dan indeks jawaban yang benar.',
      },
      {
        en: 'Write a renderQuestion(index) function that displays the current question and dynamically creates 4 option buttons.',
        id: 'Tulis fungsi renderQuestion(index) yang menampilkan pertanyaan saat ini dan secara dinamis membuat 4 tombol pilihan.',
      },
      {
        en: 'When an option is clicked, highlight it (correct = green, wrong = red), reveal the right answer, and disable all buttons.',
        id: 'Ketika pilihan diklik, sorot (benar = hijau, salah = merah), tampilkan jawaban yang benar, dan nonaktifkan semua tombol.',
      },
      {
        en: 'Add a "Next" button that advances to the next question and calls renderQuestion() — increment a score counter on correct answers.',
        id: 'Tambahkan tombol "Lanjut" yang maju ke pertanyaan berikutnya dan memanggil renderQuestion() — tambah counter skor pada jawaban benar.',
      },
      {
        en: 'After the last question, show a results screen with the final score, a performance message, and a "Restart" button that resets everything.',
        id: 'Setelah pertanyaan terakhir, tampilkan layar hasil dengan skor akhir, pesan performa, dan tombol "Mulai Ulang" yang mereset semuanya.',
      },
    ],
  },
  {
    id: 'js-color-palette',
    rarity: 'rare',
    pullRate: 18,
    title: { en: 'Color Palette Generator', id: 'Generator Palet Warna' },
    tagline: {
      en: 'Build an app that generates 5-color palettes, lets you lock colors you like, and copy hex codes.',
      id: 'Buat aplikasi yang menghasilkan 5 palet warna, membiarkanmu mengunci warna yang kamu suka, dan menyalin kode hex.',
    },
    steps: [
      {
        en: 'Write a randomHex() function that returns a random 6-digit hex color string like #a3f2c1.',
        id: 'Tulis fungsi randomHex() yang mengembalikan string warna hex 6 digit acak seperti #a3f2c1.',
      },
      {
        en: 'Render 5 color swatch divs on load — each shows the background color and its hex code as text. Auto-pick contrasting text color (black or white) based on luminance.',
        id: 'Render 5 div swatch warna saat load — masing-masing menampilkan warna latar dan kode hex-nya sebagai teks. Pilih otomatis warna teks kontras (hitam atau putih) berdasarkan luminansi.',
      },
      {
        en: 'Add a "Generate" button that replaces unlocked swatches with new random colors using a smooth CSS fade transition.',
        id: 'Tambahkan tombol "Hasilkan" yang mengganti swatch yang tidak dikunci dengan warna acak baru menggunakan transisi fade CSS yang halus.',
      },
      {
        en: 'Add a "lock" toggle to each swatch (🔒 icon) so that locked colors survive a new generation.',
        id: 'Tambahkan toggle "kunci" ke setiap swatch (ikon 🔒) sehingga warna yang dikunci bertahan saat generasi baru.',
      },
      {
        en: 'Make each swatch clickable to copy its hex code to the clipboard, then briefly show a "Copied!" toast notification.',
        id: 'Buat setiap swatch bisa diklik untuk menyalin kode hex-nya ke clipboard, lalu tampilkan notifikasi toast "Disalin!" sebentar.',
      },
    ],
  },
  {
    id: 'js-markdown-previewer',
    rarity: 'epic',
    pullRate: 12,
    title: { en: 'Live Markdown Previewer', id: 'Pratinjau Markdown Langsung' },
    tagline: {
      en: 'Build a live Markdown editor: type on the left, see rendered HTML instantly on the right.',
      id: 'Buat editor Markdown langsung: ketik di kiri, lihat HTML yang dirender secara instan di kanan.',
    },
    steps: [
      {
        en: 'Build a split-pane layout: a <textarea> on the left and a preview <div> on the right, each taking 50% width with CSS.',
        id: 'Buat tata letak split-pane: <textarea> di kiri dan <div> preview di kanan, masing-masing mengambil lebar 50% dengan CSS.',
      },
      {
        en: 'Write a parseMarkdown(text) function that converts: # Heading → <h1>, ## → <h2>, **bold** → <b>, *italic* → <i>, [text](url) → <a>.',
        id: 'Tulis fungsi parseMarkdown(text) yang mengkonversi: # Judul → <h1>, ## → <h2>, **tebal** → <b>, *miring* → <i>, [teks](url) → <a>.',
      },
      {
        en: 'Listen for the "input" event on the textarea — on every keystroke, parse the content and update the preview div\'s innerHTML.',
        id: 'Dengarkan event "input" pada textarea — pada setiap penekanan tombol, parse konten dan perbarui innerHTML div preview.',
      },
      {
        en: 'Add a small toolbar above the textarea with Bold, Italic, and Link buttons — each inserts the correct Markdown syntax at the cursor position.',
        id: 'Tambahkan toolbar kecil di atas textarea dengan tombol Bold, Italic, dan Link — masing-masing menyisipkan sintaks Markdown yang benar di posisi kursor.',
      },
      {
        en: 'Add a word/character counter below the textarea. Also add a "Copy HTML" button that copies the rendered HTML string to the clipboard.',
        id: 'Tambahkan counter kata/karakter di bawah textarea. Juga tambahkan tombol "Salin HTML" yang menyalin string HTML yang dirender ke clipboard.',
      },
    ],
  },
  {
    id: 'js-weather-dashboard',
    rarity: 'legendary',
    pullRate: 5,
    title: { en: 'Mini Weather Dashboard', id: 'Dashboard Cuaca Mini' },
    tagline: {
      en: 'Build a real weather dashboard using the Open-Meteo API (free, no API key needed).',
      id: 'Buat dashboard cuaca nyata menggunakan Open-Meteo API (gratis, tidak perlu API key).',
    },
    steps: [
      {
        en: 'Use the browser\'s navigator.geolocation.getCurrentPosition() to get the user\'s latitude and longitude.',
        id: 'Gunakan navigator.geolocation.getCurrentPosition() browser untuk mendapatkan latitude dan longitude pengguna.',
      },
      {
        en: 'Fetch current weather from Open-Meteo: https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true — display temperature, wind speed, and weather code.',
        id: 'Ambil cuaca saat ini dari Open-Meteo: https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true — tampilkan suhu, kecepatan angin, dan kode cuaca.',
      },
      {
        en: 'Map weather codes to readable labels and emoji icons (e.g. code 0 → ☀️ "Clear sky", code 61 → 🌧 "Rain"). Open-Meteo docs list all codes.',
        id: 'Petakan kode cuaca ke label yang mudah dibaca dan ikon emoji (misalnya kode 0 → ☀️ "Langit cerah", kode 61 → 🌧 "Hujan"). Dokumen Open-Meteo mencantumkan semua kode.',
      },
      {
        en: 'Fetch the daily forecast (add &daily=temperature_2m_max,temperature_2m_min&timezone=auto to the URL) and render a 7-day forecast row.',
        id: 'Ambil prakiraan harian (tambahkan &daily=temperature_2m_max,temperature_2m_min&timezone=auto ke URL) dan render baris prakiraan 7 hari.',
      },
      {
        en: 'Add a city search box that uses the Open-Meteo Geocoding API (https://geocoding-api.open-meteo.com/v1/search?name={city}) to look up coordinates, then re-fetch weather for that location.',
        id: 'Tambahkan kotak pencarian kota yang menggunakan Open-Meteo Geocoding API (https://geocoding-api.open-meteo.com/v1/search?name={city}) untuk mencari koordinat, lalu ambil ulang cuaca untuk lokasi tersebut.',
      },
    ],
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
