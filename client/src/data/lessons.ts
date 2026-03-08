import type { Lang, BiText } from '@/lib/i18n';
import { CSS_M1_NEW } from './css-m1';
import { CSS_M2_NEW } from './css-m2';
import { CSS_M3_NEW } from './css-m3';
import { CSS_M4_M5_NEW } from './css-m4-m5';
import { CSS_M6_M8_NEW } from './css-m6-m8';
import { CSS_M9_M10_NEW } from './css-m9-m10';
import { JS_M1_NEW } from './js-m1';
import { JS_M2_M3_NEW } from './js-m2-m3';
import { JS_M4_M5_NEW } from './js-m4-m5';
import { JS_M6_M7_NEW } from './js-m6-m7';
import { JS_M8_M9_NEW } from './js-m8-m9';
import { JS_M10_M11_NEW } from './js-m10-m11';
import { JS_M12_NEW } from './js-m12';

export type BlockType = 'text' | 'callout' | 'editor' | 'quiz' | 'heading' | 'key-concepts' | 'challenge';

export interface BaseBlock { id: string; type: BlockType; }

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: BiText;
}
export interface HeadingBlock extends BaseBlock {
  type: 'heading';
  level: 2 | 3;
  content: BiText;
}
export interface CalloutBlock extends BaseBlock {
  type: 'callout';
  variant: 'tip' | 'warning' | 'note' | 'best-practice' | 'mistake';
  content: BiText;
}
export interface EditorBlock extends BaseBlock {
  type: 'editor';
  language: 'html' | 'css' | 'javascript';
  initialCode: string;
  previewTemplate?: string;
}
export interface QuizBlock extends BaseBlock {
  type: 'quiz';
  question: BiText;
  options: BiText[];
  correctAnswer: number;
  explanation: BiText;
}
export interface KeyConceptsBlock extends BaseBlock {
  type: 'key-concepts';
  concepts: BiText[];
}
export interface ChallengeBlock extends BaseBlock {
  type: 'challenge';
  instruction: BiText;
  starterCode: string;
  language: 'html' | 'css' | 'javascript';
  solutionCode: string;
  hint?: BiText;
}

export type LessonBlock = TextBlock | HeadingBlock | CalloutBlock | EditorBlock | QuizBlock | KeyConceptsBlock | ChallengeBlock;

export interface LessonModule {
  number: number;
  title: BiText;
}

export interface Lesson {
  id: string;
  topicId: string;
  category: 'HTML' | 'CSS' | 'JavaScript';
  title: BiText;
  description: BiText;
  module?: LessonModule;
  blocks: LessonBlock[];
  isProject?: boolean;
}

export const LESSONS: Lesson[] = [
  // ─── HTML Module 1: Introduction ──────────────────────────────────────────
  {
    id: 'html-what-is-html',
    topicId: 'html_0a',
    category: 'HTML',
    module: { number: 1, title: { en: 'Introduction', id: 'Pendahuluan' } },
    title: { en: 'What is HTML?', id: 'Apa itu HTML?' },
    description: {
      en: 'Learn about the backbone of the World Wide Web and how it structures everything you see online.',
      id: 'Pelajari tentang tulang punggung World Wide Web dan bagaimana ia menyusun semua yang Anda lihat secara online.'
    },
    blocks: [
      { id: 'kc1', type: 'key-concepts', concepts: [
        { en: 'HTML stands for HyperText Markup Language', id: 'HTML adalah singkatan dari HyperText Markup Language' },
        { en: 'It is the standard language for creating web pages', id: 'Ini adalah bahasa standar untuk membuat halaman web' },
        { en: 'HTML uses "tags" to describe the structure of a page', id: 'HTML menggunakan "tag" untuk mendeskripsikan struktur halaman' }
      ]},
      { id: 't1', type: 'text', content: {
        en: 'Imagine a building. The HTML is like the structure — the walls, floors, and ceilings. It defines where the headings, paragraphs, and images go. Without HTML, there would be no web as we know it.',
        id: 'Bayangkan sebuah bangunan. HTML seperti strukturnya — dinding, lantai, dan langit-langit. Ini menentukan di mana judul, paragraf, dan gambar berada. Tanpa HTML, tidak akan ada web seperti yang kita kenal.'
      }},
      { id: 't2', type: 'text', content: {
        en: 'HTML is not a programming language; it is a markup language. It tells the browser how to display content by wrapping it in tags like <h1> for a heading or <p> for a paragraph.',
        id: 'HTML bukanlah bahasa pemrograman; ini adalah bahasa markup. Ini memberi tahu browser cara menampilkan konten dengan membungkusnya dalam tag seperti <h1> untuk judul atau <p> untuk paragraf.'
      }},
      { id: 'c1', type: 'callout', variant: 'tip', content: {
        en: 'Most HTML elements have an opening tag <html> and a closing tag </html>.',
        id: 'Kebanyakan elemen HTML memiliki tag pembuka <html> dan tag penutup </html>.'
      }},
      { id: 'e1', type: 'editor', language: 'html', initialCode: '<h1>This is a heading</h1>\n<p>This is a paragraph of text.</p>' },
      { id: 'q1', type: 'quiz',
        question: { en: 'What does HTML stand for?', id: 'Apa kepanjangan dari HTML?' },
        options: [
          { en: 'HyperText Markup Language', id: 'HyperText Markup Language' },
          { en: 'HighText Machine Language', id: 'HighText Machine Language' },
          { en: 'HyperLink and Text Management', id: 'HyperLink and Text Management' },
          { en: 'Home Tool Markup Language', id: 'Home Tool Markup Language' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'HTML stands for HyperText Markup Language.',
          id: 'HTML adalah singkatan dari HyperText Markup Language.'
        }
      }
    ]
  },
  {
    id: 'html-how-web-works',
    topicId: 'html_0b',
    category: 'HTML',
    module: { number: 1, title: { en: 'Introduction', id: 'Pendahuluan' } },
    title: { en: 'How Websites Work', id: 'Bagaimana Situs Web Bekerja' },
    description: {
      en: 'Understand the journey of a website from a server to your browser.',
      id: 'Pahami perjalanan situs web dari server ke browser Anda.'
    },
    blocks: [
      { id: 'kc1', type: 'key-concepts', concepts: [
        { en: 'Browsers (Chrome, Safari) read HTML code', id: 'Browser (Chrome, Safari) membaca kode HTML' },
        { en: 'Servers store website files', id: 'Server menyimpan file situs web' },
        { en: 'The Internet connects your browser to the server', id: 'Internet menghubungkan browser Anda ke server' }
      ]},
      { id: 't1', type: 'text', content: {
        en: 'When you type a URL into your browser, it sends a request over the internet to a server. The server then sends back files (HTML, CSS, JS) which your browser "renders" or translates into the visual page you see.',
        id: 'Saat Anda mengetik URL ke browser, ia mengirimkan permintaan melalui internet ke server. Server kemudian mengirimkan kembali file (HTML, CSS, JS) yang "dirender" atau diterjemahkan oleh browser Anda ke dalam halaman visual yang Anda lihat.'
      }},
      { id: 't2', type: 'text', content: {
        en: 'Think of the browser as a translator. It reads the code and follows the instructions to draw the page correctly.',
        id: 'Bayangkan browser sebagai penerjemah. Ia membaca kode dan mengikuti instruksi untuk menggambar halaman dengan benar.'
      }},
      { id: 'c1', type: 'callout', variant: 'note', content: {
        en: 'HTML provides the content, CSS provides the style, and JavaScript provides the behavior.',
        id: 'HTML menyediakan konten, CSS menyediakan gaya, dan JavaScript menyediakan perilaku.'
      }},
      { id: 'e1', type: 'editor', language: 'html', initialCode: '<!-- Your browser reads this and shows a title -->\n<h1>The Web is Amazing!</h1>' },
      { id: 'q1', type: 'quiz',
        question: { en: 'Which software is responsible for rendering HTML code?', id: 'Perangkat lunak mana yang bertanggung jawab untuk merender kode HTML?' },
        options: [
          { en: 'The Operating System', id: 'Sistem Operasi' },
          { en: 'The Web Browser', id: 'Browser Web' },
          { en: 'The Server', id: 'Server' },
          { en: 'The Search Engine', id: 'Mesin Pencari' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Web browsers like Chrome, Firefox, and Safari are designed to read HTML and display it as a web page.',
          id: 'Browser web seperti Chrome, Firefox, dan Safari dirancang untuk membaca HTML dan menampilkannya sebagai halaman web.'
        }
      }
    ]
  },
  {
    id: 'html-first-page',
    topicId: 'html_0c',
    category: 'HTML',
    module: { number: 1, title: { en: 'Introduction', id: 'Pendahuluan' } },
    title: { en: 'Your First HTML Page', id: 'Halaman HTML Pertama Anda' },
    description: {
      en: 'Create a real HTML file structure and see it come to life.',
      id: 'Buat struktur file HTML asli dan lihat hasilnya.'
    },
    blocks: [
      { id: 'kc1', type: 'key-concepts', concepts: [
        { en: 'HTML files end with .html extension', id: 'File HTML berakhiran dengan ekstensi .html' },
        { en: 'index.html is the standard name for a home page', id: 'index.html adalah nama standar untuk halaman beranda' },
        { en: 'Every page needs a basic structure', id: 'Setiap halaman membutuhkan struktur dasar' }
      ]},
      { id: 't1', type: 'text', content: {
        en: 'To build a website, you create text files with a ".html" extension. The most important file is usually called "index.html", which servers look for by default.',
        id: 'Untuk membangun situs web, Anda membuat file teks dengan ekstensi ".html". File yang paling penting biasanya disebut "index.html", yang dicari server secara default.'
      }},
      { id: 't2', type: 'text', content: {
        en: 'Even the simplest page should include the <!DOCTYPE html> declaration to ensure modern standards are used.',
        id: 'Bahkan halaman yang paling sederhana pun harus menyertakan deklarasi <!DOCTYPE html> untuk memastikan standar modern digunakan.'
      }},
      { id: 'c1', type: 'callout', variant: 'best-practice', content: {
        en: 'Keep your filenames lowercase and avoid spaces — use hyphens instead!',
        id: 'Gunakan huruf kecil untuk nama file Anda dan hindari spasi — gunakan tanda hubung!'
      }},
      { id: 'e1', type: 'editor', language: 'html', initialCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello World!</h1>\n  <p>This is my first webpage.</p>\n</body>\n</html>' },
      { id: 'q1', type: 'quiz',
        question: { en: 'What is the standard file extension for web pages?', id: 'Apa ekstensi file standar untuk halaman web?' },
        options: [
          { en: '.txt', id: '.txt' },
          { en: '.web', id: '.web' },
          { en: '.html', id: '.html' },
          { en: '.site', id: '.site' }
        ],
        correctAnswer: 2,
        explanation: {
          en: '.html is the required extension for browsers to recognize the file as an HTML document.',
          id: '.html adalah ekstensi yang diperlukan agar browser mengenali file sebagai dokumen HTML.'
        }
      }
    ]
  },
  // ─── HTML Module 1: Document Structure (Existing) ──────────────────────────
  {
    id: 'html-document-structure',
    topicId: 'html_1',
    category: 'HTML',
    module: { number: 1, title: { en: 'Introduction', id: 'Pendahuluan' } },
    title: { en: 'Document Structure', id: 'Struktur Dokumen' },
    description: {
      en: 'Every HTML page shares a common skeleton. Learn the essential tags that form the foundation of any webpage.',
      id: 'Setiap halaman HTML memiliki kerangka yang sama. Pelajari tag-tag penting yang membentuk fondasi setiap halaman web.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'The Skeleton of the Web', id: 'Kerangka Web' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Every HTML document has a required structure. Think of it like a formal letter — it has a header section with metadata, and a body section with the actual visible content. Without this structure, browsers may render pages incorrectly.',
          id: 'Setiap dokumen HTML memiliki struktur yang diperlukan. Bayangkan seperti surat resmi — memiliki bagian kepala dengan metadata, dan bagian isi dengan konten yang terlihat. Tanpa struktur ini, browser mungkin merender halaman secara tidak benar.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'The <!DOCTYPE html> declaration tells the browser you are writing HTML5. It must be the very first thing in your file.',
          id: '<!DOCTYPE html> memberitahu browser bahwa kamu menulis HTML5. Ini harus menjadi baris pertama dalam file-mu.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Welcome to WebDevLearn!</h1>\n    <p>Every great website starts with this simple structure.</p>\n  </body>\n</html>'
      },
      {
        id: 't2', type: 'text',
        content: {
          en: 'The <head> tag holds invisible information about your page — the character set, title shown in the browser tab, and links to stylesheets. The <body> holds everything the user actually sees.',
          id: 'Tag <head> menyimpan informasi tak terlihat tentang halaman — kumpulan karakter, judul yang ditampilkan di tab browser, dan tautan ke stylesheet. Tag <body> berisi semua yang dilihat pengguna.'
        }
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which tag contains the visible content of a webpage?', id: 'Tag mana yang berisi konten yang terlihat di halaman web?' },
        options: [
          { en: '<head>', id: '<head>' },
          { en: '<html>', id: '<html>' },
          { en: '<body>', id: '<body>' },
          { en: '<meta>', id: '<meta>' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The <body> tag contains all visible content — headings, paragraphs, images, and more.',
          id: 'Tag <body> berisi semua konten yang terlihat — judul, paragraf, gambar, dan lainnya.'
        }
      }
    ]
  },

  // ─── HTML Module 2: Text Content ──────────────────────────────────────────
  {
    id: 'html-headings-text',
    topicId: 'html_2',
    category: 'HTML',
    module: { number: 2, title: { en: 'Text Content', id: 'Konten Teks' } },
    title: { en: 'Headings & Text', id: 'Judul & Teks' },
    description: {
      en: 'Structure your content clearly with headings, paragraphs, bold, and italic text.',
      id: 'Susun konten Anda dengan jelas menggunakan judul, paragraf, teks tebal, dan teks miring.'
    },
    blocks: [
      { id: 'kc1', type: 'key-concepts', concepts: [
        { en: 'Headings go from <h1> (largest) to <h6> (smallest)', id: 'Judul berkisar dari <h1> (terbesar) hingga <h6> (terkecil)' },
        { en: 'Paragraphs use the <p> tag', id: 'Paragraf menggunakan tag <p>' },
        { en: 'Semantic tags (<strong>, <em>) convey meaning', id: 'Tag semantik (<strong>, <em>) menyampaikan makna' }
      ]},
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Hierarchy Matters', id: 'Hierarki Itu Penting' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'HTML provides six levels of headings, from <h1> (most important) to <h6> (least important). You should only have one <h1> per page — it acts as the main title. Think of headings like a book: h1 is the book title, h2 is chapter names, h3 is sections within chapters.',
          id: 'HTML menyediakan enam tingkat judul, dari <h1> (terpenting) hingga <h6> (paling tidak penting). Sebaiknya hanya ada satu <h1> per halaman — sebagai judul utama. Bayangkan judul seperti buku: h1 adalah judul buku, h2 adalah nama bab, h3 adalah bagian dalam bab.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Use <strong> for bold text with importance, and <em> for italic text with emphasis. Avoid using <b> and <i> — they only change appearance without conveying meaning.',
          id: 'Gunakan <strong> untuk teks tebal yang penting, dan <em> untuk teks miring dengan penekanan. Hindari menggunakan <b> dan <i> — keduanya hanya mengubah tampilan tanpa menyampaikan makna.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<h1>The Main Title</h1>\n<h2>A Section Heading</h2>\n<p>This is a normal paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>\n<h3>A Sub-section</h3>\n<p>You can also use <mark>highlighted text</mark> to draw attention.</p>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'How many <h1> tags should a page ideally have?', id: 'Berapa banyak tag <h1> yang idealnya dimiliki sebuah halaman?' },
        options: [
          { en: 'As many as needed', id: 'Sebanyak yang diperlukan' },
          { en: 'Only one', id: 'Hanya satu' },
          { en: 'At least two', id: 'Minimal dua' },
          { en: 'None', id: 'Tidak ada' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'A page should have exactly one <h1> as the main title. This helps search engines and screen readers understand the page structure.',
          id: 'Sebuah halaman sebaiknya memiliki tepat satu <h1> sebagai judul utama. Ini membantu mesin pencari dan pembaca layar memahami struktur halaman.'
        }
      }
    ]
  },
  {
    id: 'html-inline-elements',
    topicId: 'html_2b',
    category: 'HTML',
    module: { number: 2, title: { en: 'Text Content', id: 'Konten Teks' } },
    title: { en: 'Bold, Italic & Inline Elements', id: 'Teks Tebal, Miring & Elemen Inline' },
    description: {
      en: 'Learn how to format text within a sentence using inline elements.',
      id: 'Pelajari cara memformat teks dalam sebuah kalimat menggunakan elemen inline.'
    },
    blocks: [
      { id: 'kc1', type: 'key-concepts', concepts: [
        { en: 'Inline elements do not start on a new line', id: 'Elemen inline tidak dimulai pada baris baru' },
        { en: 'Use <strong> for importance and <em> for emphasis', id: 'Gunakan <strong> untuk kepentingan dan <em> untuk penekanan' },
        { en: '<mark>, <u>, <small> are other common inline tags', id: '<mark>, <u>, <small> adalah tag inline umum lainnya' }
      ]},
      { id: 't1', type: 'text', content: {
        en: 'Inline elements only take up as much width as necessary. They stay "in line" with the surrounding text. This is different from block-level elements (like <h1> or <p>), which always start on a new line.',
        id: 'Elemen inline hanya mengambil lebar sebanyak yang diperlukan. Mereka tetap "sejajar" dengan teks di sekitarnya. Ini berbeda dari elemen level-blok (seperti <h1> atau <p>), yang selalu dimulai pada baris baru.'
      }},
      { id: 't2', type: 'text', content: {
        en: 'Besides <strong> and <em>, you can use <mark> to highlight text, <small> for fine print, and <u> for underlines (though underlines should be used sparingly to avoid confusion with links).',
        id: 'Selain <strong> dan <em>, Anda dapat menggunakan <mark> untuk menyorot teks, <small> untuk tulisan kecil, dan <u> untuk garis bawah (meskipun garis bawah harus digunakan dengan hemat agar tidak tertukar dengan tautan).'
      }},
      { id: 'c1', type: 'callout', variant: 'mistake', content: {
        en: 'Don\'t use <b> or <i> just for styling. Use <strong> and <em> to give the text semantic meaning.',
        id: 'Jangan gunakan <b> atau <i> hanya untuk gaya. Gunakan <strong> dan <em> untuk memberikan makna semantik pada teks.'
      }},
      { id: 'e1', type: 'editor', language: 'html', initialCode: '<p>This sentence has <mark>highlighted</mark>, <strong>bold</strong>, <em>italic</em>, and <small>small</small> text.</p>' },
      { id: 'q1', type: 'quiz',
        question: { en: 'What is the main characteristic of an inline element?', id: 'Apa karakteristik utama dari elemen inline?' },
        options: [
          { en: 'It always starts on a new line', id: 'Selalu dimulai pada baris baru' },
          { en: 'It only takes up as much width as its content', id: 'Hanya mengambil lebar sebanyak kontennya' },
          { en: 'It is used for main titles only', id: 'Hanya digunakan untuk judul utama' },
          { en: 'It cannot contain text', id: 'Tidak dapat berisi teks' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Inline elements do not force a new line and only occupy the width of their content.',
          id: 'Elemen inline tidak memaksa baris baru dan hanya menempati lebar kontennya.'
        }
      }
    ]
  },
  {
    id: 'html-line-breaks',
    topicId: 'html_2c',
    category: 'HTML',
    module: { number: 2, title: { en: 'Text Content', id: 'Konten Teks' } },
    title: { en: 'Line Breaks & Horizontal Rules', id: 'Garis Baru & Garis Horizontal' },
    description: {
      en: 'Control the flow and separation of your content with <br> and <hr>.',
      id: 'Kontrol alur dan pemisahan konten Anda dengan <br> dan <hr>.'
    },
    blocks: [
      { id: 'kc1', type: 'key-concepts', concepts: [
        { en: '<br> creates a single line break', id: '<br> membuat satu garis baru' },
        { en: '<hr> creates a horizontal thematic break', id: '<hr> membuat garis pemisah horizontal' },
        { en: "Both are 'empty' tags with no closing tag", id: "Keduanya adalah tag 'kosong' tanpa tag penutup" }
      ]},
      { id: 't1', type: 'text', content: {
        en: 'Sometimes you need to start a new line without starting a new paragraph. The <br> tag is used for this. It is an empty tag, meaning it doesn\'t have a closing tag.',
        id: 'Terkadang Anda perlu memulai baris baru tanpa memulai paragraf baru. Tag <br> digunakan untuk ini. Ini adalah tag kosong, artinya tidak memiliki tag penutup.'
      }},
      { id: 't2', type: 'text', content: {
        en: 'The <hr> tag is used to separate content sections visually with a horizontal line. It represents a thematic break in the story or a shift in topic.',
        id: 'Tag <hr> digunakan untuk memisahkan bagian konten secara visual dengan garis horizontal. Ini mewakili jeda tematik dalam cerita atau pergeseran topik.'
      }},
      { id: 'c1', type: 'callout', variant: 'warning', content: {
        en: 'Don\'t use <br> to create large spaces between paragraphs. Use CSS margins instead!',
        id: 'Jangan gunakan <br> untuk membuat spasi besar antar paragraf. Gunakan margin CSS sebagai gantinya!'
      }},
      { id: 'e1', type: 'editor', language: 'html', initialCode: '<p>First line.<br>Second line (same paragraph).</p>\n<hr>\n<p>New section after a horizontal rule.</p>' },
      { id: 'q1', type: 'quiz',
        question: { en: 'Which tag is used to create a horizontal line?', id: 'Tag mana yang digunakan untuk membuat garis horizontal?' },
        options: [
          { en: '<line>', id: '<line>' },
          { en: '<br>', id: '<br>' },
          { en: '<hr>', id: '<hr>' },
          { en: '<divider>', id: '<divider>' }
        ],
        correctAnswer: 2,
        explanation: {
          en: '<hr> stands for Horizontal Rule.',
          id: '<hr> adalah singkatan dari Horizontal Rule (Garis Horizontal).'
        }
      }
    ]
  },
  // ─── HTML Module 3: Links & Media ──────────────────────────────────────────
  {
    id: 'html-links-anchors',
    topicId: 'html_3',
    category: 'HTML',
    module: { number: 3, title: { en: 'Links & Media', id: 'Tautan & Media' } },
    title: { en: 'Links & Anchors', id: 'Tautan & Jangkar' },
    description: {
      en: 'Connect pages and navigate within a page using anchor tags.',
      id: 'Hubungkan halaman dan navigasi dalam halaman menggunakan tag anchor.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'The Web is Links', id: 'Web Adalah Tautan' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'The anchor tag <a> is what makes the web a "web" — it connects pages together. The href attribute specifies the destination URL. You can link to external sites, other pages on your site, or even specific sections on the same page.',
          id: 'Tag anchor <a> adalah yang membuat web menjadi "web" — ia menghubungkan halaman-halaman. Atribut href menentukan URL tujuan. Anda bisa menautkan ke situs eksternal, halaman lain di situs Anda, atau bahkan bagian tertentu di halaman yang sama.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Use target="_blank" to open a link in a new tab. Always pair it with rel="noopener noreferrer" for security.',
          id: 'Gunakan target="_blank" untuk membuka tautan di tab baru. Selalu pasangkan dengan rel="noopener noreferrer" untuk keamanan.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<!-- External link -->\n<a href="https://www.example.com" target="_blank" rel="noopener noreferrer">\n  Visit Example.com\n</a>\n\n<br><br>\n\n<!-- Link to a section on the same page -->\n<a href="#about">Jump to About section</a>\n\n<br><br>\n\n<!-- Email link -->\n<a href="mailto:hello@example.com">Send me an email</a>\n\n<h2 id="about" style="margin-top: 40px">About Section</h2>\n<p>You scrolled here using an anchor link!</p>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which attribute defines where a link goes?', id: 'Atribut mana yang menentukan ke mana tautan menuju?' },
        options: [
          { en: 'src', id: 'src' },
          { en: 'href', id: 'href' },
          { en: 'link', id: 'link' },
          { en: 'url', id: 'url' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The href (Hypertext Reference) attribute on <a> tags specifies the URL destination of the link.',
          id: 'Atribut href (Hypertext Reference) pada tag <a> menentukan URL tujuan dari tautan.'
        }
      }
    ]
  },

  // ─── HTML 4 ───────────────────────────────────────────────────────────────
  {
    id: 'html-images',
    topicId: 'html_4',
    category: 'HTML',
    title: { en: 'Images', id: 'Gambar' },
    description: {
      en: 'Embed and optimize images for accessible, fast-loading web pages.',
      id: 'Sematkan dan optimalkan gambar untuk halaman web yang aksesibel dan cepat dimuat.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'A Picture Worth a Thousand Words', id: 'Gambar Seharga Seribu Kata' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'The <img> tag embeds images into your page. Unlike most HTML tags, it is self-closing — it has no closing tag. Two attributes are essential: src (the image source URL) and alt (alternative text for accessibility).',
          id: 'Tag <img> menyematkan gambar ke halaman Anda. Berbeda dengan kebanyakan tag HTML, tag ini bersifat self-closing — tidak ada tag penutup. Dua atribut sangat penting: src (URL sumber gambar) dan alt (teks alternatif untuk aksesibilitas).'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'best-practice',
        content: {
          en: 'Always write meaningful alt text. Screen readers read this aloud to visually impaired users. If an image is purely decorative, use alt="" (empty string).',
          id: 'Selalu tulis teks alt yang bermakna. Pembaca layar membaca ini keras-keras kepada pengguna yang memiliki gangguan penglihatan. Jika gambar murni dekoratif, gunakan alt="" (string kosong).'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<!-- Basic image -->\n<img \n  src="https://picsum.photos/400/200"\n  alt="A random scenic photo"\n  width="400"\n  height="200"\n>\n\n<!-- Image with a caption using figure -->\n<figure style="margin-top: 16px">\n  <img\n    src="https://picsum.photos/300/150?grayscale"\n    alt="A grayscale landscape"\n    width="300"\n    height="150"\n  >\n  <figcaption>A beautiful grayscale landscape</figcaption>\n</figure>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What is the purpose of the alt attribute on an image?', id: 'Apa fungsi atribut alt pada gambar?' },
        options: [
          { en: 'To set the image size', id: 'Untuk mengatur ukuran gambar' },
          { en: 'To provide alternative text for accessibility', id: 'Untuk menyediakan teks alternatif bagi aksesibilitas' },
          { en: 'To link the image to another page', id: 'Untuk menautkan gambar ke halaman lain' },
          { en: 'To add a caption below the image', id: 'Untuk menambahkan keterangan di bawah gambar' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The alt attribute provides a text description of the image for screen readers and appears when the image fails to load.',
          id: 'Atribut alt memberikan deskripsi teks gambar untuk pembaca layar dan muncul ketika gambar gagal dimuat.'
        }
      }
    ]
  },

  // ─── HTML 5 ───────────────────────────────────────────────────────────────
  {
    id: 'html-lists',
    topicId: 'html_5',
    category: 'HTML',
    title: { en: 'Lists', id: 'Daftar' },
    description: {
      en: 'Organize information into ordered and unordered lists.',
      id: 'Susun informasi ke dalam daftar berurutan dan tidak berurutan.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Organizing Content', id: 'Mengorganisir Konten' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'HTML has two main list types: unordered lists (<ul>) for items without a specific order (shown with bullet points), and ordered lists (<ol>) for sequential items (shown with numbers). Each item goes inside a <li> tag.',
          id: 'HTML memiliki dua jenis daftar utama: daftar tidak berurutan (<ul>) untuk item tanpa urutan tertentu (ditampilkan dengan poin bullet), dan daftar berurutan (<ol>) untuk item berurutan (ditampilkan dengan angka). Setiap item diletakkan di dalam tag <li>.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'Lists can be nested inside each other. Just place a new <ul> or <ol> inside any <li> to create a sub-list.',
          id: 'Daftar bisa disarangkan satu sama lain. Cukup tempatkan <ul> atau <ol> baru di dalam <li> manapun untuk membuat sub-daftar.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<h2>My Favorite Foods</h2>\n<ul>\n  <li>Pizza</li>\n  <li>Sushi\n    <ul>\n      <li>Salmon Roll</li>\n      <li>Tuna Nigiri</li>\n    </ul>\n  </li>\n  <li>Tacos</li>\n</ul>\n\n<h2>Steps to Make Tea</h2>\n<ol>\n  <li>Boil water</li>\n  <li>Add a tea bag</li>\n  <li>Wait 3 minutes</li>\n  <li>Remove bag and enjoy</li>\n</ol>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which tag is used for each item inside a list?', id: 'Tag apa yang digunakan untuk setiap item di dalam daftar?' },
        options: [
          { en: '<item>', id: '<item>' },
          { en: '<li>', id: '<li>' },
          { en: '<ul>', id: '<ul>' },
          { en: '<dt>', id: '<dt>' }
        ],
        correctAnswer: 1,
        explanation: {
          en: '<li> stands for "list item" and is used inside both <ul> and <ol> to wrap each individual item.',
          id: '<li> adalah singkatan dari "list item" (item daftar) dan digunakan di dalam <ul> maupun <ol> untuk membungkus setiap item.'
        }
      }
    ]
  },

  // ─── HTML 6 ───────────────────────────────────────────────────────────────
  {
    id: 'html-forms',
    topicId: 'html_6',
    category: 'HTML',
    title: { en: 'Forms & Inputs', id: 'Formulir & Input' },
    description: {
      en: 'Collect user data with forms, text fields, dropdowns, and buttons.',
      id: 'Kumpulkan data pengguna dengan formulir, field teks, dropdown, dan tombol.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Collecting User Input', id: 'Mengumpulkan Input Pengguna' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Forms are how users interact with websites — logging in, searching, filling out registrations. The <form> tag wraps all the inputs. The action attribute says where to send data, and method says how (GET or POST).',
          id: 'Formulir adalah cara pengguna berinteraksi dengan situs web — login, pencarian, mengisi registrasi. Tag <form> membungkus semua input. Atribut action menentukan ke mana data dikirim, dan method menentukan caranya (GET atau POST).'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'best-practice',
        content: {
          en: 'Always pair every <input> with a <label> using the for attribute matching the input id. This improves accessibility and makes clicking the label focus the input.',
          id: 'Selalu pasangkan setiap <input> dengan <label> menggunakan atribut for yang sesuai dengan id input. Ini meningkatkan aksesibilitas dan membuat klik pada label memfokuskan input.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<form style="display: flex; flex-direction: column; gap: 12px; max-width: 300px;">\n  <div>\n    <label for="name">Your Name:</label><br>\n    <input type="text" id="name" name="name" placeholder="John Doe">\n  </div>\n  <div>\n    <label for="email">Email:</label><br>\n    <input type="email" id="email" name="email" placeholder="john@example.com">\n  </div>\n  <div>\n    <label for="role">Role:</label><br>\n    <select id="role" name="role">\n      <option value="dev">Developer</option>\n      <option value="design">Designer</option>\n      <option value="other">Other</option>\n    </select>\n  </div>\n  <div>\n    <input type="checkbox" id="agree" name="agree">\n    <label for="agree">I agree to the terms</label>\n  </div>\n  <button type="submit">Submit</button>\n</form>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which input type should you use for email addresses?', id: 'Tipe input apa yang harus digunakan untuk alamat email?' },
        options: [
          { en: 'type="text"', id: 'type="text"' },
          { en: 'type="email"', id: 'type="email"' },
          { en: 'type="username"', id: 'type="username"' },
          { en: 'type="mail"', id: 'type="mail"' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'type="email" provides built-in validation that checks for a valid email format, and mobile keyboards show the @ symbol automatically.',
          id: 'type="email" menyediakan validasi bawaan yang memeriksa format email yang valid, dan keyboard mobile menampilkan simbol @ secara otomatis.'
        }
      }
    ]
  },

  // ─── HTML 7 ───────────────────────────────────────────────────────────────
  {
    id: 'html-semantic',
    topicId: 'html_7',
    category: 'HTML',
    title: { en: 'Semantic HTML', id: 'HTML Semantik' },
    description: {
      en: 'Use meaningful tags that describe your content for better SEO and accessibility.',
      id: 'Gunakan tag bermakna yang mendeskripsikan konten Anda untuk SEO dan aksesibilitas yang lebih baik.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Meaning Over Appearance', id: 'Makna di Atas Tampilan' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Semantic HTML uses elements that describe their own meaning. Instead of using <div> for everything, HTML5 introduced tags like <header>, <nav>, <main>, <article>, <aside>, <section>, and <footer>. These tell browsers and assistive technologies what each part of the page is for.',
          id: 'HTML Semantik menggunakan elemen yang mendeskripsikan maknanya sendiri. Daripada menggunakan <div> untuk segalanya, HTML5 memperkenalkan tag seperti <header>, <nav>, <main>, <article>, <aside>, <section>, dan <footer>. Ini memberi tahu browser dan teknologi asistif tentang fungsi setiap bagian halaman.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Search engines like Google give higher weight to content inside semantic tags. A <main> tag tells Google this is your primary content.',
          id: 'Mesin pencari seperti Google memberikan bobot lebih tinggi pada konten di dalam tag semantik. Tag <main> memberi tahu Google bahwa ini adalah konten utama Anda.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<header style="background:#f0f0f0; padding:12px;">\n  <h1>My Blog</h1>\n  <nav>\n    <a href="#">Home</a> |\n    <a href="#">Articles</a> |\n    <a href="#">Contact</a>\n  </nav>\n</header>\n\n<main style="padding:12px;">\n  <article>\n    <h2>My First Post</h2>\n    <p>Published on <time datetime="2024-03-10">March 10, 2024</time></p>\n    <p>This is the article content...</p>\n  </article>\n</main>\n\n<footer style="background:#f0f0f0; padding:12px;">\n  <p>© 2024 My Blog. All rights reserved.</p>\n</footer>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What is the main benefit of using semantic HTML tags?', id: 'Apa manfaat utama menggunakan tag HTML semantik?' },
        options: [
          { en: 'They make the page load faster', id: 'Membuat halaman dimuat lebih cepat' },
          { en: 'They make text bold automatically', id: 'Membuat teks otomatis menjadi tebal' },
          { en: 'They describe content meaning to browsers and assistive tools', id: 'Mendeskripsikan makna konten untuk browser dan alat asistif' },
          { en: 'They replace the need for CSS', id: 'Menggantikan kebutuhan CSS' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'Semantic tags communicate the purpose of each content section to search engines, screen readers, and other tools — improving SEO and accessibility.',
          id: 'Tag semantik mengkomunikasikan tujuan setiap bagian konten kepada mesin pencari, pembaca layar, dan alat lainnya — meningkatkan SEO dan aksesibilitas.'
        }
      }
    ]
  },

  // ─── HTML 8 ───────────────────────────────────────────────────────────────
  {
    id: 'html-tables',
    topicId: 'html_8',
    category: 'HTML',
    title: { en: 'Tables', id: 'Tabel' },
    description: {
      en: 'Display structured, tabular data using HTML table elements.',
      id: 'Tampilkan data terstruktur dan tabular menggunakan elemen tabel HTML.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Data in Rows and Columns', id: 'Data dalam Baris dan Kolom' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'HTML tables are built with a hierarchy of tags: <table> wraps everything, <thead> for the header row, <tbody> for data rows, <tr> for each row, <th> for header cells, and <td> for data cells. Tables are perfect for displaying spreadsheet-like data.',
          id: 'Tabel HTML dibangun dengan hierarki tag: <table> membungkus segalanya, <thead> untuk baris header, <tbody> untuk baris data, <tr> untuk setiap baris, <th> untuk sel header, dan <td> untuk sel data. Tabel sempurna untuk menampilkan data seperti spreadsheet.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'warning',
        content: {
          en: 'Never use tables for page layout! Tables are only for tabular data. Use CSS Flexbox or Grid for layout.',
          id: 'Jangan pernah menggunakan tabel untuk tata letak halaman! Tabel hanya untuk data tabular. Gunakan CSS Flexbox atau Grid untuk tata letak.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'html',
        initialCode: '<style>\n  table { border-collapse: collapse; width: 100%; }\n  th, td { border: 1px solid #ccc; padding: 8px 12px; text-align: left; }\n  th { background: #f0f0f0; font-weight: bold; }\n  tr:nth-child(even) { background: #fafafa; }\n</style>\n\n<table>\n  <thead>\n    <tr>\n      <th>Name</th>\n      <th>Language</th>\n      <th>Level</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Alice</td>\n      <td>JavaScript</td>\n      <td>Advanced</td>\n    </tr>\n    <tr>\n      <td>Bob</td>\n      <td>Python</td>\n      <td>Beginner</td>\n    </tr>\n    <tr>\n      <td>Carol</td>\n      <td>HTML/CSS</td>\n      <td>Intermediate</td>\n    </tr>\n  </tbody>\n</table>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which tag creates a table header cell (bold and centered by default)?', id: 'Tag mana yang membuat sel header tabel (tebal dan rata tengah secara default)?' },
        options: [
          { en: '<td>', id: '<td>' },
          { en: '<header>', id: '<header>' },
          { en: '<th>', id: '<th>' },
          { en: '<thead>', id: '<thead>' }
        ],
        correctAnswer: 2,
        explanation: {
          en: '<th> (table header) creates a header cell that is bold and centered by default, while <td> creates a regular data cell.',
          id: '<th> (table header) membuat sel header yang tebal dan rata tengah secara default, sedangkan <td> membuat sel data biasa.'
        }
      }
    ]
  },

  // ─── CSS: New Module 1–10 Lessons ────────────────────────────────────────
  ...CSS_M1_NEW,
  ...CSS_M2_NEW,
  ...CSS_M3_NEW,
  ...CSS_M4_M5_NEW,
  ...CSS_M6_M8_NEW,
  ...CSS_M9_M10_NEW,
  // ─── CSS 1 ────────────────────────────────────────────────────────────────
  {
    id: 'css-selectors',
    topicId: 'css_1',
    category: 'CSS',
    module: { number: 1, title: { en: 'CSS Fundamentals', id: 'Fundamental CSS' } },
    title: { en: 'Selectors', id: 'Selektor' },
    description: {
      en: 'Target HTML elements with precision using CSS selectors.',
      id: 'Targetkan elemen HTML dengan presisi menggunakan selektor CSS.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Targeting Elements', id: 'Menargetkan Elemen' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'CSS selectors determine which HTML elements get styled. The most common are: tag selectors (p), class selectors (.card), ID selectors (#header), and descendant selectors (nav a). You can combine them for highly specific targeting.',
          id: 'Selektor CSS menentukan elemen HTML mana yang mendapatkan gaya. Yang paling umum adalah: selektor tag (p), selektor kelas (.card), selektor ID (#header), dan selektor turunan (nav a). Anda dapat menggabungkannya untuk penargetan yang sangat spesifik.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Classes can be reused on many elements. IDs should be unique per page. Prefer classes for styling — IDs are better suited for JavaScript hooks.',
          id: 'Kelas dapat digunakan kembali di banyak elemen. ID harus unik per halaman. Gunakan kelas untuk styling — ID lebih cocok untuk hook JavaScript.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '/* Tag selector */\nh2 {\n  color: #264de4;\n}\n\n/* Class selector */\n.highlight {\n  background-color: #fffbeb;\n  border-left: 3px solid #f59e0b;\n  padding: 8px 12px;\n  border-radius: 4px;\n}\n\n/* ID selector */\n#special {\n  font-size: 1.5rem;\n  font-weight: 700;\n}\n\n/* Descendant selector */\n.card p {\n  color: #6b6b6b;\n}',
        previewTemplate: '<h2>CSS Selectors Demo</h2><p class="highlight">This has the .highlight class</p><p id="special">This has the #special id</p><div class="card"><p>I am inside .card, so I am gray</p></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which symbol is used to target an element by its class?', id: 'Simbol mana yang digunakan untuk menargetkan elemen berdasarkan kelasnya?' },
        options: [
          { en: '#', id: '#' },
          { en: '.', id: '.' },
          { en: '@', id: '@' },
          { en: '*', id: '*' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The dot (.) targets elements by class name. For example, .card styles all elements with class="card".',
          id: 'Titik (.) menargetkan elemen berdasarkan nama kelas. Misalnya, .card menggayakan semua elemen dengan class="card".'
        }
      }
    ]
  },

  // ─── CSS 2 ────────────────────────────────────────────────────────────────
  {
    id: 'css-box-model',
    topicId: 'css_2',
    category: 'CSS',
    module: { number: 3, title: { en: 'Box Model', id: 'Model Kotak' } },
    title: { en: 'Box Model', id: 'Model Kotak' },
    description: {
      en: 'Understand how every HTML element is a box with margin, border, padding, and content.',
      id: 'Pahami bagaimana setiap elemen HTML adalah kotak dengan margin, border, padding, dan konten.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Every Element is a Box', id: 'Setiap Elemen adalah Kotak' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'The CSS box model describes how every element is rendered as a rectangular box. From outside to inside: margin (space outside the border), border (the frame), padding (space inside the border), and content (your text/image). Understanding this model is fundamental to controlling layout.',
          id: 'Model kotak CSS mendeskripsikan bagaimana setiap elemen dirender sebagai kotak persegi panjang. Dari luar ke dalam: margin (ruang di luar border), border (bingkai), padding (ruang di dalam border), dan konten (teks/gambar Anda). Memahami model ini sangat penting untuk mengontrol tata letak.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'By default, width and height apply only to the content area. Add box-sizing: border-box to make width include padding and border — this is much more intuitive.',
          id: 'Secara default, width dan height hanya berlaku pada area konten. Tambahkan box-sizing: border-box agar width mencakup padding dan border — ini jauh lebih intuitif.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '.box {\n  box-sizing: border-box;\n  width: 200px;\n  height: 100px;\n  padding: 20px;\n  border: 3px solid #264de4;\n  margin: 24px auto;\n  background-color: #f0f4ff;\n  font-family: sans-serif;\n}\n\n/* Try changing padding and margin! */\n.outer {\n  background: #e9e9e7;\n  padding: 10px;\n}',
        previewTemplate: '<div class="outer"><div class="box">Content Area</div><div class="box">Another Box</div></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What property adds space INSIDE an element, between its content and border?', id: 'Properti apa yang menambahkan ruang di DALAM elemen, antara konten dan border-nya?' },
        options: [
          { en: 'margin', id: 'margin' },
          { en: 'border', id: 'border' },
          { en: 'padding', id: 'padding' },
          { en: 'spacing', id: 'spacing' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'Padding adds space inside the element, between its content and its border. Margin adds space outside the border.',
          id: 'Padding menambahkan ruang di dalam elemen, antara konten dan border-nya. Margin menambahkan ruang di luar border.'
        }
      }
    ]
  },

  // ─── CSS 3 ────────────────────────────────────────────────────────────────
  {
    id: 'css-flexbox',
    topicId: 'css_3',
    category: 'CSS',
    module: { number: 5, title: { en: 'Flexbox', id: 'Flexbox' } },
    title: { en: 'Flexbox', id: 'Flexbox' },
    description: {
      en: 'Build one-dimensional layouts with the powerful Flexbox system.',
      id: 'Bangun tata letak satu dimensi dengan sistem Flexbox yang powerful.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Flexible Box Layout', id: 'Tata Letak Kotak Fleksibel' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Flexbox is a CSS layout model that makes it easy to align and distribute space among items in a container. Apply display: flex to a container, and its children become flex items that you can control with properties like justify-content (main axis) and align-items (cross axis).',
          id: 'Flexbox adalah model tata letak CSS yang memudahkan penyelarasan dan distribusi ruang di antara item dalam sebuah container. Terapkan display: flex pada container, dan anak-anaknya menjadi flex item yang dapat dikontrol dengan properti seperti justify-content (sumbu utama) dan align-items (sumbu silang).'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Use justify-content: center and align-items: center on a flex container to perfectly center any element — a classic trick that used to be difficult!',
          id: 'Gunakan justify-content: center dan align-items: center pada flex container untuk memusatkan elemen dengan sempurna — trik klasik yang dulu sulit dilakukan!'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  padding: 16px;\n  background: #f7f6f3;\n  border-radius: 8px;\n}\n\n.item {\n  background: #264de4;\n  color: white;\n  padding: 12px 20px;\n  border-radius: 6px;\n  font-family: sans-serif;\n  font-weight: 600;\n}\n\n.item:nth-child(2) {\n  background: #e44d26;\n  padding: 20px 20px;\n}',
        previewTemplate: '<div class="container"><div class="item">One</div><div class="item">Two</div><div class="item">Three</div></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which CSS property turns an element into a flex container?', id: 'Properti CSS mana yang mengubah elemen menjadi flex container?' },
        options: [
          { en: 'position: flex', id: 'position: flex' },
          { en: 'display: flex', id: 'display: flex' },
          { en: 'layout: flex', id: 'layout: flex' },
          { en: 'flex: enable', id: 'flex: enable' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'display: flex transforms an element into a flex container, enabling flex layout for all its direct children.',
          id: 'display: flex mengubah elemen menjadi flex container, mengaktifkan tata letak flex untuk semua anak langsungnya.'
        }
      }
    ]
  },

  // ─── CSS 4 ────────────────────────────────────────────────────────────────
  {
    id: 'css-grid',
    topicId: 'css_4',
    category: 'CSS',
    module: { number: 6, title: { en: 'CSS Grid', id: 'CSS Grid' } },
    title: { en: 'CSS Grid', id: 'CSS Grid' },
    description: {
      en: 'Create complex two-dimensional layouts with CSS Grid.',
      id: 'Buat tata letak dua dimensi yang kompleks dengan CSS Grid.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Two-Dimensional Layout', id: 'Tata Letak Dua Dimensi' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'CSS Grid is the most powerful layout system in CSS. It lets you define both rows and columns at the same time. Use grid-template-columns to define column sizes, grid-template-rows for rows, and gap for spacing. The fr unit divides available space proportionally.',
          id: 'CSS Grid adalah sistem tata letak paling powerful dalam CSS. Ini memungkinkan Anda mendefinisikan baris dan kolom secara bersamaan. Gunakan grid-template-columns untuk mendefinisikan ukuran kolom, grid-template-rows untuk baris, dan gap untuk spasi. Satuan fr membagi ruang yang tersedia secara proporsional.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'Use repeat(3, 1fr) as a shorthand for 1fr 1fr 1fr. The repeat() function saves you from typing repeated values.',
          id: 'Gunakan repeat(3, 1fr) sebagai singkatan dari 1fr 1fr 1fr. Fungsi repeat() menghemat Anda dari mengetik nilai berulang.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '.grid-container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: auto;\n  gap: 12px;\n  padding: 12px;\n  background: #f7f6f3;\n}\n\n.grid-item {\n  background: white;\n  border: 1px solid #e9e9e7;\n  padding: 16px;\n  border-radius: 6px;\n  text-align: center;\n  font-family: sans-serif;\n}\n\n.grid-item:first-child {\n  grid-column: 1 / 3; /* Spans 2 columns */\n  background: #264de4;\n  color: white;\n}',
        previewTemplate: '<div class="grid-container"><div class="grid-item">Wide (spans 2)</div><div class="grid-item">Item 2</div><div class="grid-item">Item 3</div><div class="grid-item">Item 4</div><div class="grid-item">Item 5</div></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What does the fr unit represent in CSS Grid?', id: 'Apa yang diwakili satuan fr dalam CSS Grid?' },
        options: [
          { en: 'Fixed pixels', id: 'Piksel tetap' },
          { en: 'Font-relative size', id: 'Ukuran relatif font' },
          { en: 'A fraction of available space', id: 'Sebagian kecil dari ruang yang tersedia' },
          { en: 'Frame rate', id: 'Frame rate' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'fr stands for "fraction." 1fr means one fraction of the available space. 1fr 2fr gives the first column 1/3 and the second column 2/3 of the total space.',
          id: 'fr adalah singkatan dari "fraction" (pecahan). 1fr berarti satu pecahan dari ruang yang tersedia. 1fr 2fr memberikan kolom pertama 1/3 dan kolom kedua 2/3 dari total ruang.'
        }
      }
    ]
  },

  // ─── CSS 5 ────────────────────────────────────────────────────────────────
  {
    id: 'css-colors',
    topicId: 'css_5',
    category: 'CSS',
    module: { number: 1, title: { en: 'CSS Fundamentals', id: 'Fundamental CSS' } },
    title: { en: 'Colors & Backgrounds', id: 'Warna & Latar Belakang' },
    description: {
      en: 'Apply colors using hex, RGB, HSL, and create beautiful backgrounds.',
      id: 'Terapkan warna menggunakan hex, RGB, HSL, dan buat latar belakang yang indah.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'A World of Color', id: 'Dunia Penuh Warna' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'CSS supports many color formats: named colors (red, blue), hex codes (#ff5733), RGB (rgb(255, 87, 51)), and HSL (hsl(11, 100%, 60%)). HSL is the most intuitive — H is hue (0-360°), S is saturation, L is lightness. You can also use rgba() and hsla() to add transparency.',
          id: 'CSS mendukung banyak format warna: warna bernama (red, blue), kode hex (#ff5733), RGB (rgb(255, 87, 51)), dan HSL (hsl(11, 100%, 60%)). HSL paling intuitif — H adalah hue (0-360°), S adalah saturasi, L adalah kecerahan. Anda juga dapat menggunakan rgba() dan hsla() untuk menambahkan transparansi.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'CSS gradients create beautiful backgrounds without images. Use linear-gradient(direction, color1, color2) to create a smooth color transition.',
          id: 'Gradasi CSS membuat latar belakang yang indah tanpa gambar. Gunakan linear-gradient(arah, warna1, warna2) untuk membuat transisi warna yang halus.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '.color-demo {\n  font-family: sans-serif;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n}\n.box { padding: 16px; border-radius: 8px; color: white; font-weight: 600; }\n.hex { background-color: #e44d26; }\n.rgb { background-color: rgb(38, 77, 228); }\n.hsl { background-color: hsl(46, 100%, 39%); }\n.gradient {\n  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);\n}\n.transparent { background: rgba(0,0,0,0.15); color: #1f1f1f; border: 1px solid rgba(0,0,0,0.2); }',
        previewTemplate: '<div class="color-demo"><div class="box hex">Hex: #e44d26</div><div class="box rgb">RGB: rgb(38,77,228)</div><div class="box hsl">HSL: hsl(46,100%,39%)</div><div class="box gradient">Linear Gradient</div><div class="box transparent">rgba (transparent)</div></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'In HSL color, what does the "L" (lightness) value of 0% produce?', id: 'Dalam warna HSL, apa yang dihasilkan nilai "L" (lightness) 0%?' },
        options: [
          { en: 'White', id: 'Putih' },
          { en: 'The pure hue color', id: 'Warna hue murni' },
          { en: 'Transparent', id: 'Transparan' },
          { en: 'Black', id: 'Hitam' }
        ],
        correctAnswer: 3,
        explanation: {
          en: 'In HSL, lightness 0% is black and 100% is white. 50% gives you the pure, vivid color at the specified hue.',
          id: 'Dalam HSL, lightness 0% adalah hitam dan 100% adalah putih. 50% memberikan warna murni dan cerah pada hue yang ditentukan.'
        }
      }
    ]
  },

  // ─── CSS 6 ────────────────────────────────────────────────────────────────
  {
    id: 'css-typography',
    topicId: 'css_6',
    category: 'CSS',
    module: { number: 2, title: { en: 'Typography', id: 'Tipografi' } },
    title: { en: 'Typography', id: 'Tipografi' },
    description: {
      en: 'Control fonts, sizes, spacing, and text styling for readable, beautiful content.',
      id: 'Kontrol font, ukuran, spasi, dan gaya teks untuk konten yang dapat dibaca dan indah.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Text is Design', id: 'Teks adalah Desain' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Typography is one of the most important aspects of web design. CSS gives you full control over fonts (font-family), sizes (font-size), weights (font-weight), line height (line-height), letter spacing (letter-spacing), and alignment (text-align). Use Google Fonts to add custom typefaces via a link tag.',
          id: 'Tipografi adalah salah satu aspek terpenting dalam desain web. CSS memberi Anda kontrol penuh atas font (font-family), ukuran (font-size), ketebalan (font-weight), tinggi baris (line-height), spasi huruf (letter-spacing), dan perataan (text-align). Gunakan Google Fonts untuk menambahkan jenis huruf kustom melalui tag link.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'best-practice',
        content: {
          en: 'Ideal body line-height is 1.5–1.75. Too tight makes text hard to read; too loose makes it feel disconnected. A font-size of 16px is the standard browser default for good reason.',
          id: 'Line-height body yang ideal adalah 1,5–1,75. Terlalu rapat membuat teks sulit dibaca; terlalu longgar membuat teks terasa tidak terhubung. Font-size 16px adalah default browser standar karena alasan yang baik.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: 'body {\n  font-family: "Georgia", serif;\n  font-size: 16px;\n  line-height: 1.7;\n  color: #1f1f1f;\n  padding: 16px;\n  max-width: 500px;\n}\n\nh1 {\n  font-size: 2rem;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  margin-bottom: 8px;\n}\n\n.subtitle {\n  font-size: 1.1rem;\n  color: #6b6b6b;\n  font-style: italic;\n  margin-bottom: 20px;\n}\n\n.highlight {\n  font-family: monospace;\n  background: #f0f0f0;\n  padding: 1px 5px;\n  border-radius: 3px;\n  font-size: 0.875em;\n}',
        previewTemplate: '<h1>Typography Matters</h1><p class="subtitle">Good type makes content readable and beautiful.</p><p>Well-set body text uses comfortable <span class="highlight">line-height</span> and appropriate <span class="highlight">font-size</span> to guide the eye naturally across the page.</p>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which unit is relative to the parent element\'s font-size?', id: 'Satuan mana yang relatif terhadap font-size elemen induk?' },
        options: [
          { en: 'px', id: 'px' },
          { en: 'rem', id: 'rem' },
          { en: 'em', id: 'em' },
          { en: 'vw', id: 'vw' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'em is relative to the font-size of the parent element. rem is relative to the root (html) element\'s font-size, which is more predictable.',
          id: 'em relatif terhadap font-size elemen induk. rem relatif terhadap font-size elemen root (html), yang lebih dapat diprediksi.'
        }
      }
    ]
  },

  // ─── CSS 7 ────────────────────────────────────────────────────────────────
  {
    id: 'css-transitions',
    topicId: 'css_7',
    category: 'CSS',
    module: { number: 9, title: { en: 'Animations', id: 'Animasi' } },
    title: { en: 'Transitions & Animations', id: 'Transisi & Animasi' },
    description: {
      en: 'Bring your UI to life with smooth CSS transitions and keyframe animations.',
      id: 'Hidupkan UI Anda dengan transisi CSS yang halus dan animasi keyframe.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Motion & Feedback', id: 'Gerakan & Umpan Balik' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'CSS transitions animate property changes smoothly. The transition property specifies: what to animate, how long, and the easing curve. CSS animations go further — using @keyframes you can define multi-step sequences that play automatically or on a loop.',
          id: 'Transisi CSS menganimasi perubahan properti dengan halus. Properti transition menentukan: apa yang dianimasikan, berapa lama, dan kurva easing. Animasi CSS lebih lanjut — menggunakan @keyframes Anda dapat mendefinisikan urutan multi-langkah yang diputar secara otomatis atau dalam loop.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'best-practice',
        content: {
          en: 'Animate only transform and opacity for maximum performance. These properties are GPU-accelerated. Avoid animating width, height, or margin as they trigger layout recalculations.',
          id: 'Animasikan hanya transform dan opacity untuk performa maksimum. Properti ini diakselerasi GPU. Hindari menganimasikan width, height, atau margin karena memicu perhitungan ulang tata letak.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '.btn {\n  background: #264de4;\n  color: white;\n  border: none;\n  padding: 12px 28px;\n  border-radius: 6px;\n  font-size: 16px;\n  cursor: pointer;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n\n.btn:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(38, 77, 228, 0.4);\n}\n\n.btn:active {\n  transform: translateY(0);\n}\n\n@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.05); }\n}\n\n.badge {\n  display: inline-block;\n  background: #e44d26;\n  color: white;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin-left: 12px;\n  animation: pulse 2s ease-in-out infinite;\n}',
        previewTemplate: '<div style="padding:24px; font-family:sans-serif;"><button class="btn">Hover Me!</button><span class="badge">New</span></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which CSS rule defines the steps of a CSS animation?', id: 'Aturan CSS mana yang mendefinisikan langkah-langkah animasi CSS?' },
        options: [
          { en: '@animation', id: '@animation' },
          { en: '@transition', id: '@transition' },
          { en: '@keyframes', id: '@keyframes' },
          { en: '@steps', id: '@steps' }
        ],
        correctAnswer: 2,
        explanation: {
          en: '@keyframes defines the animation sequence. You then apply it with the animation property on an element.',
          id: '@keyframes mendefinisikan urutan animasi. Anda kemudian menerapkannya dengan properti animation pada sebuah elemen.'
        }
      }
    ]
  },

  // ─── CSS 8 ────────────────────────────────────────────────────────────────
  {
    id: 'css-responsive',
    topicId: 'css_8',
    category: 'CSS',
    module: { number: 7, title: { en: 'Responsive Design', id: 'Desain Responsif' } },
    title: { en: 'Responsive Design', id: 'Desain Responsif' },
    description: {
      en: 'Make your website look great on any screen size with media queries.',
      id: 'Buat situs web Anda terlihat bagus di ukuran layar apapun dengan media query.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'One Website, Every Screen', id: 'Satu Situs Web, Setiap Layar' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Responsive design ensures your website works well on all devices — phones, tablets, and desktops. Media queries (@media) let you apply different CSS rules based on screen width. The "mobile-first" approach means you write styles for mobile by default, then add overrides for larger screens.',
          id: 'Desain responsif memastikan situs web Anda berfungsi dengan baik di semua perangkat — ponsel, tablet, dan desktop. Media query (@media) memungkinkan Anda menerapkan aturan CSS berbeda berdasarkan lebar layar. Pendekatan "mobile-first" berarti Anda menulis gaya untuk mobile secara default, lalu menambahkan override untuk layar yang lebih besar.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'Common breakpoints: 480px (small phones), 768px (tablets), 1024px (laptops), 1280px (desktops). You do not need to use all of them — pick what makes sense for your design.',
          id: 'Breakpoint umum: 480px (ponsel kecil), 768px (tablet), 1024px (laptop), 1280px (desktop). Anda tidak perlu menggunakan semuanya — pilih yang masuk akal untuk desain Anda.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'css',
        initialCode: '.container {\n  display: grid;\n  grid-template-columns: 1fr; /* Mobile: 1 column */\n  gap: 12px;\n  padding: 12px;\n  font-family: sans-serif;\n}\n\n/* Tablet: 2 columns */\n@media (min-width: 600px) {\n  .container {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n\n/* Desktop: 3 columns */\n@media (min-width: 900px) {\n  .container {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n\n.card {\n  background: #f7f6f3;\n  border: 1px solid #e9e9e7;\n  border-radius: 8px;\n  padding: 16px;\n  text-align: center;\n}',
        previewTemplate: '<div class="container"><div class="card">Card 1</div><div class="card">Card 2</div><div class="card">Card 3</div><div class="card">Card 4</div><div class="card">Card 5</div><div class="card">Card 6</div></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What CSS feature lets you apply styles based on screen size?', id: 'Fitur CSS apa yang memungkinkan Anda menerapkan gaya berdasarkan ukuran layar?' },
        options: [
          { en: '@import', id: '@import' },
          { en: '@media', id: '@media' },
          { en: '@screen', id: '@screen' },
          { en: '@viewport', id: '@viewport' }
        ],
        correctAnswer: 1,
        explanation: {
          en: '@media queries apply CSS rules conditionally based on device characteristics like screen width, height, or orientation.',
          id: '@media query menerapkan aturan CSS secara kondisional berdasarkan karakteristik perangkat seperti lebar layar, tinggi, atau orientasi.'
        }
      }
    ]
  },

  // ─── JS: New Module 1–12 Lessons ─────────────────────────────────────────
  ...JS_M1_NEW,
  ...JS_M2_M3_NEW,
  ...JS_M4_M5_NEW,
  ...JS_M6_M7_NEW,
  ...JS_M8_M9_NEW,
  ...JS_M10_M11_NEW,
  ...JS_M12_NEW,
  // ─── JS 1 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-variables',
    topicId: 'js_1',
    category: 'JavaScript',
    module: { number: 1, title: { en: 'JavaScript Basics', id: 'Dasar JavaScript' } },
    title: { en: 'Variables & Types', id: 'Variabel & Tipe Data' },
    description: {
      en: 'Store and work with data using variables and JavaScript\'s core data types.',
      id: 'Simpan dan kerjakan data menggunakan variabel dan tipe data inti JavaScript.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Storing Information', id: 'Menyimpan Informasi' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Variables are named containers for storing data. JavaScript has three declaration keywords: var (old, avoid), let (block-scoped, can be reassigned), and const (block-scoped, cannot be reassigned). JavaScript is dynamically typed — variables can hold strings, numbers, booleans, arrays, objects, and more.',
          id: 'Variabel adalah kontainer bernama untuk menyimpan data. JavaScript memiliki tiga kata kunci deklarasi: var (lama, hindari), let (block-scoped, dapat diubah), dan const (block-scoped, tidak dapat diubah). JavaScript diketik secara dinamis — variabel dapat menampung string, angka, boolean, array, objek, dan lainnya.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'best-practice',
        content: {
          en: 'Default to const. Use let only when you need to reassign. Never use var in modern JavaScript.',
          id: 'Gunakan const sebagai default. Gunakan let hanya saat Anda perlu mengubah nilai. Jangan pernah menggunakan var di JavaScript modern.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: 'const name = "WebDevLearn";\nlet score = 0;\nconst isActive = true;\nconst colors = ["red", "green", "blue"];\nconst user = { name: "Alice", age: 25 };\n\n// Template literals\nconst message = `Hello from ${name}!`;\n\n// typeof operator\nconsole.log(typeof name);    // "string"\nconsole.log(typeof score);   // "number"\nconsole.log(typeof isActive);// "boolean"\nconsole.log(typeof colors);  // "object"\n\n// Update let variable\nscore += 10;\nconsole.log(`Score: ${score}`);\nconsole.log(message);',
        previewTemplate: '<div id="output" style="font-family:monospace; padding:16px; background:#f7f6f3; border-radius:8px; white-space:pre-wrap;"></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which keyword declares a variable that CANNOT be reassigned?', id: 'Kata kunci mana yang mendeklarasikan variabel yang TIDAK BISA diubah nilainya?' },
        options: [
          { en: 'var', id: 'var' },
          { en: 'let', id: 'let' },
          { en: 'const', id: 'const' },
          { en: 'fixed', id: 'fixed' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'const declares a variable whose binding cannot be reassigned after initialization. Note: you can still mutate object and array contents declared with const.',
          id: 'const mendeklarasikan variabel yang ikatannya tidak dapat diubah setelah inisialisasi. Catatan: Anda masih bisa mengubah isi objek dan array yang dideklarasikan dengan const.'
        }
      }
    ]
  },

  // ─── JS 2 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-functions',
    topicId: 'js_2',
    category: 'JavaScript',
    module: { number: 4, title: { en: 'Functions', id: 'Fungsi' } },
    title: { en: 'Functions', id: 'Fungsi' },
    description: {
      en: 'Create reusable blocks of code with functions and arrow functions.',
      id: 'Buat blok kode yang dapat digunakan kembali dengan fungsi dan arrow function.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Reusable Logic', id: 'Logika yang Dapat Digunakan Kembali' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Functions are reusable blocks of code that perform a specific task. JavaScript has function declarations, function expressions, and modern arrow functions (=>). Functions can accept parameters (inputs) and return values (outputs).',
          id: 'Fungsi adalah blok kode yang dapat digunakan kembali yang melakukan tugas tertentu. JavaScript memiliki deklarasi fungsi, ekspresi fungsi, dan arrow function modern (=>). Fungsi dapat menerima parameter (input) dan mengembalikan nilai (output).'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'Arrow functions (=>) have shorter syntax and do not have their own "this" context, making them ideal for callbacks. Use regular functions when you need "this" binding.',
          id: 'Arrow function (=>) memiliki sintaks yang lebih pendek dan tidak memiliki konteks "this" sendiri, membuatnya ideal untuk callback. Gunakan fungsi biasa saat Anda membutuhkan binding "this".'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: '// Function declaration\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\n// Arrow function\nconst double = (n) => n * 2;\n\n// Arrow function with block body\nconst calculateBMI = (weight, height) => {\n  const bmi = weight / (height * height);\n  return bmi.toFixed(1);\n};\n\n// Higher-order function\nconst numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);\n\nconsole.log(greet("World"));\nconsole.log(`4 doubled = ${double(4)}`);\nconsole.log(`BMI: ${calculateBMI(70, 1.75)}`);\nconsole.log(`Doubled array: ${doubled}`);\n',
        previewTemplate: '<div id="output" style="font-family:monospace; padding:16px; background:#f7f6f3; border-radius:8px; white-space:pre-wrap;"></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What does the return keyword do in a function?', id: 'Apa yang dilakukan kata kunci return dalam sebuah fungsi?' },
        options: [
          { en: 'Exits the entire program', id: 'Keluar dari seluruh program' },
          { en: 'Stops and outputs a value from the function', id: 'Menghentikan dan mengeluarkan nilai dari fungsi' },
          { en: 'Declares a new variable', id: 'Mendeklarasikan variabel baru' },
          { en: 'Calls the function again', id: 'Memanggil fungsi lagi' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'return stops function execution and specifies the value to be returned to the caller. Functions without return implicitly return undefined.',
          id: 'return menghentikan eksekusi fungsi dan menentukan nilai yang dikembalikan ke pemanggil. Fungsi tanpa return secara implisit mengembalikan undefined.'
        }
      }
    ]
  },

  // ─── JS 3 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-dom',
    topicId: 'js_3',
    category: 'JavaScript',
    module: { number: 7, title: { en: 'DOM Manipulation', id: 'Manipulasi DOM' } },
    title: { en: 'DOM Manipulation', id: 'Manipulasi DOM' },
    description: {
      en: 'Read and modify HTML elements dynamically using the Document Object Model.',
      id: 'Baca dan modifikasi elemen HTML secara dinamis menggunakan Document Object Model.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'The Living Document', id: 'Dokumen yang Hidup' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'The DOM (Document Object Model) is a tree-like representation of your HTML page that JavaScript can read and modify. Use document.getElementById(), document.querySelector() to select elements, then change their textContent, innerHTML, style, or classList.',
          id: 'DOM (Document Object Model) adalah representasi berbentuk pohon dari halaman HTML Anda yang dapat dibaca dan dimodifikasi oleh JavaScript. Gunakan document.getElementById(), document.querySelector() untuk memilih elemen, kemudian ubah textContent, innerHTML, style, atau classList-nya.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Prefer querySelector() over getElementById() — it\'s more flexible, accepts any CSS selector, and works consistently for all element types.',
          id: 'Lebih baik gunakan querySelector() daripada getElementById() — lebih fleksibel, menerima selektor CSS apapun, dan bekerja konsisten untuk semua jenis elemen.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: '// Select elements\nconst title = document.querySelector(\'#title\');\nconst counter = document.querySelector(\'#counter\');\nconst btn = document.querySelector(\'#btn\');\nconst colorBox = document.querySelector(\'#colorBox\');\n\nlet count = 0;\nconst colors = [\'#e44d26\', \'#264de4\', \'#c9a000\', \'#0f7b6c\'];\n\nbtn.addEventListener(\'click\', () => {\n  count++;\n  counter.textContent = count;\n  // Cycle through colors\n  const color = colors[count % colors.length];\n  colorBox.style.backgroundColor = color;\n  title.textContent = `Clicked ${count} times!`;\n});\n',
        previewTemplate: '<div style="font-family:sans-serif; padding:16px; text-align:center;"><h2 id="title">Click the button!</h2><div id="colorBox" style="width:100px; height:100px; background:#e9e9e7; border-radius:8px; margin:16px auto; transition:background 0.3s;"></div><p>Count: <strong id="counter">0</strong></p><button id="btn" style="padding:10px 24px; background:#264de4; color:white; border:none; border-radius:6px; cursor:pointer; font-size:16px;">Click Me</button></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which method selects the FIRST matching element by CSS selector?', id: 'Metode mana yang memilih elemen pertama yang cocok berdasarkan selektor CSS?' },
        options: [
          { en: 'document.getElement()', id: 'document.getElement()' },
          { en: 'document.querySelector()', id: 'document.querySelector()' },
          { en: 'document.findElement()', id: 'document.findElement()' },
          { en: 'document.selectAll()', id: 'document.selectAll()' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'document.querySelector(selector) returns the first matching element. document.querySelectorAll() returns all matches as a NodeList.',
          id: 'document.querySelector(selektor) mengembalikan elemen pertama yang cocok. document.querySelectorAll() mengembalikan semua kecocokan sebagai NodeList.'
        }
      }
    ]
  },

  // ─── JS 4 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-events',
    topicId: 'js_4',
    category: 'JavaScript',
    module: { number: 8, title: { en: 'Events', id: 'Event' } },
    title: { en: 'Event Listeners', id: 'Event Listener' },
    description: {
      en: 'Respond to user actions like clicks, keypresses, and form submissions.',
      id: 'Respons terhadap aksi pengguna seperti klik, penekanan tombol, dan pengiriman formulir.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Responding to the User', id: 'Merespons Pengguna' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Events are things that happen in the browser — a click, a keypress, a mouse move. addEventListener() attaches a listener to an element that calls a function (callback) whenever the event fires. The event object passed to your callback contains details about what happened.',
          id: 'Event adalah hal-hal yang terjadi di browser — klik, penekanan tombol, gerakan mouse. addEventListener() menambahkan listener ke elemen yang memanggil fungsi (callback) setiap kali event terjadi. Objek event yang diteruskan ke callback Anda berisi detail tentang apa yang terjadi.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Use event.preventDefault() to stop default browser behavior — for example, preventing a form from reloading the page when submitted.',
          id: 'Gunakan event.preventDefault() untuk menghentikan perilaku browser default — misalnya, mencegah formulir memuat ulang halaman saat dikirimkan.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: 'const input = document.querySelector(\'#textInput\');\nconst display = document.querySelector(\'#display\');\nconst form = document.querySelector(\'#myForm\');\nconst log = document.querySelector(\'#log\');\n\n// Input event - fires on every keystroke\ninput.addEventListener(\'input\', (e) => {\n  display.textContent = e.target.value || \'(empty)\';\n});\n\n// Keydown event\ninput.addEventListener(\'keydown\', (e) => {\n  if (e.key === \'Enter\') {\n    log.textContent = `Submitted: "${input.value}"`;\n    input.value = \'\';\n  }\n});\n\n// Form submit - prevent default reload\nform.addEventListener(\'submit\', (e) => {\n  e.preventDefault();\n  log.textContent = `Form submitted with: "${input.value}"`;\n  input.value = \'\';\n});',
        previewTemplate: '<div style="font-family:sans-serif; padding:16px;"><form id="myForm"><input id="textInput" type="text" placeholder="Type something..." style="padding:8px; border:1px solid #ccc; border-radius:4px; width:200px"><button type="submit" style="margin-left:8px; padding:8px 16px; background:#264de4; color:white; border:none; border-radius:4px; cursor:pointer;">Submit</button></form><p>Live: <strong id="display">(empty)</strong></p><p id="log" style="color:#0f7b6c;"></p></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which method attaches an event handler to an element?', id: 'Metode mana yang melampirkan event handler ke sebuah elemen?' },
        options: [
          { en: 'element.onEvent()', id: 'element.onEvent()' },
          { en: 'element.attachEvent()', id: 'element.attachEvent()' },
          { en: 'element.addEventListener()', id: 'element.addEventListener()' },
          { en: 'element.listenFor()', id: 'element.listenFor()' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'addEventListener(eventType, callback) is the standard modern way to attach event handlers. It allows multiple handlers for the same event type.',
          id: 'addEventListener(tipeEvent, callback) adalah cara modern standar untuk melampirkan event handler. Ini memungkinkan beberapa handler untuk jenis event yang sama.'
        }
      }
    ]
  },

  // ─── JS 5 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-arrays',
    topicId: 'js_5',
    category: 'JavaScript',
    module: { number: 5, title: { en: 'Arrays', id: 'Array' } },
    title: { en: 'Arrays & Loops', id: 'Array & Perulangan' },
    description: {
      en: 'Store collections of data and process them efficiently with loops and array methods.',
      id: 'Simpan koleksi data dan proses secara efisien dengan perulangan dan metode array.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Collections & Iteration', id: 'Koleksi & Iterasi' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Arrays store ordered lists of values. Access items by index (zero-based). Modern JavaScript has powerful array methods: map() transforms each item, filter() keeps items matching a condition, reduce() accumulates a value, find() returns the first match, and forEach() iterates without returning.',
          id: 'Array menyimpan daftar nilai yang berurutan. Akses item berdasarkan indeks (berbasis nol). JavaScript modern memiliki metode array yang powerful: map() mentransformasi setiap item, filter() menyimpan item yang memenuhi kondisi, reduce() mengakumulasi nilai, find() mengembalikan kecocokan pertama, dan forEach() mengiterasi tanpa mengembalikan nilai.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'note',
        content: {
          en: 'Array methods like map(), filter(), and reduce() do NOT modify the original array — they return new ones. This "immutability" pattern leads to safer, more predictable code.',
          id: 'Metode array seperti map(), filter(), dan reduce() TIDAK memodifikasi array asli — mereka mengembalikan array baru. Pola "immutability" ini menghasilkan kode yang lebih aman dan dapat diprediksi.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: 'const products = [\n  { name: "Laptop", price: 1200, inStock: true },\n  { name: "Phone", price: 800, inStock: false },\n  { name: "Tablet", price: 450, inStock: true },\n  { name: "Monitor", price: 350, inStock: true },\n];\n\n// filter: only in-stock items\nconst available = products.filter(p => p.inStock);\n\n// map: get just the names\nconst names = available.map(p => p.name);\n\n// reduce: total price of in-stock items\nconst total = available.reduce((sum, p) => sum + p.price, 0);\n\nconsole.log("Available:", names);\nconsole.log("Total: $" + total);\n\n// for...of loop\nfor (const product of available) {\n  console.log(`${product.name}: $${product.price}`);\n}',
        previewTemplate: '<div id="output" style="font-family:monospace; padding:16px; background:#f7f6f3; border-radius:8px; white-space:pre-wrap;"></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'Which array method creates a NEW array by transforming each element?', id: 'Metode array mana yang membuat array BARU dengan mentransformasi setiap elemen?' },
        options: [
          { en: 'forEach()', id: 'forEach()' },
          { en: 'filter()', id: 'filter()' },
          { en: 'map()', id: 'map()' },
          { en: 'find()', id: 'find()' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'map() creates a new array where each element is the result of calling a function on the corresponding element of the original array.',
          id: 'map() membuat array baru di mana setiap elemen adalah hasil pemanggilan fungsi pada elemen yang sesuai dari array asli.'
        }
      }
    ]
  },

  // ─── JS 6 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-conditionals',
    topicId: 'js_6',
    category: 'JavaScript',
    module: { number: 2, title: { en: 'Control Flow', id: 'Alur Kontrol' } },
    title: { en: 'Conditionals', id: 'Kondisional' },
    description: {
      en: 'Control program flow with if/else statements and logical operators.',
      id: 'Kontrol alur program dengan pernyataan if/else dan operator logika.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Making Decisions', id: 'Mengambil Keputusan' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'Conditionals let your program make decisions. The if/else statement executes code based on whether a condition is true or false. JavaScript also has the ternary operator (condition ? true : false) for short inline conditions, and switch/case for checking multiple specific values.',
          id: 'Kondisional memungkinkan program Anda mengambil keputusan. Pernyataan if/else mengeksekusi kode berdasarkan apakah kondisi benar atau salah. JavaScript juga memiliki operator ternary (kondisi ? benar : salah) untuk kondisi inline singkat, dan switch/case untuk memeriksa beberapa nilai tertentu.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'tip',
        content: {
          en: 'Use === (strict equality) instead of == (loose equality). === checks both value AND type, preventing subtle bugs like "0" == 0 being true.',
          id: 'Gunakan === (kesetaraan ketat) bukan == (kesetaraan longgar). === memeriksa nilai DAN tipe, mencegah bug halus seperti "0" == 0 yang bernilai true.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: 'function grade(score) {\n  if (score >= 90) return "A";\n  else if (score >= 80) return "B";\n  else if (score >= 70) return "C";\n  else if (score >= 60) return "D";\n  else return "F";\n}\n\nfunction classify(n) {\n  // Ternary operator\n  return n % 2 === 0 ? "even" : "odd";\n}\n\nfunction getDayType(day) {\n  switch (day) {\n    case "Saturday":\n    case "Sunday":\n      return "Weekend";\n    default:\n      return "Weekday";\n  }\n}\n\nconsole.log(grade(95));   // A\nconsole.log(grade(72));   // C\nconsole.log(classify(4)); // even\nconsole.log(getDayType("Saturday")); // Weekend\nconsole.log(getDayType("Tuesday"));  // Weekday',
        previewTemplate: '<div id="output" style="font-family:monospace; padding:16px; background:#f7f6f3; border-radius:8px; white-space:pre-wrap;"></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What is the result of: (5 === "5") in JavaScript?', id: 'Apa hasil dari: (5 === "5") di JavaScript?' },
        options: [
          { en: 'true', id: 'true' },
          { en: 'false', id: 'false' },
          { en: 'undefined', id: 'undefined' },
          { en: 'Error', id: 'Error' }
        ],
        correctAnswer: 1,
        explanation: {
          en: '=== (strict equality) compares both value AND type. 5 is a number and "5" is a string, so they are NOT equal. 5 == "5" would be true due to type coercion.',
          id: '=== (kesetaraan ketat) membandingkan nilai DAN tipe. 5 adalah angka dan "5" adalah string, sehingga keduanya TIDAK sama. 5 == "5" akan bernilai true karena konversi tipe.'
        }
      }
    ]
  },

  // ─── JS 7 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-fetch',
    topicId: 'js_7',
    category: 'JavaScript',
    module: { number: 10, title: { en: 'Asynchronous JavaScript', id: 'JavaScript Asinkron' } },
    title: { en: 'Fetch & Promises', id: 'Fetch & Promise' },
    description: {
      en: 'Load data from APIs asynchronously using the Fetch API and async/await.',
      id: 'Muat data dari API secara asinkron menggunakan Fetch API dan async/await.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Getting Data from the Internet', id: 'Mengambil Data dari Internet' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'JavaScript is single-threaded, so network requests are asynchronous — they happen in the background without blocking the page. Promises represent a future value. The Fetch API returns a Promise for HTTP requests. Modern async/await syntax makes asynchronous code look and read like synchronous code.',
          id: 'JavaScript bersifat single-threaded, sehingga permintaan jaringan bersifat asinkron — terjadi di latar belakang tanpa memblokir halaman. Promise mewakili nilai di masa mendatang. Fetch API mengembalikan Promise untuk permintaan HTTP. Sintaks async/await modern membuat kode asinkron terlihat dan dibaca seperti kode sinkron.'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'warning',
        content: {
          en: 'Always handle errors in fetch calls! Use try/catch with async/await, or .catch() with Promises. Network requests can fail for many reasons — bad connection, server errors, etc.',
          id: 'Selalu tangani error dalam panggilan fetch! Gunakan try/catch dengan async/await, atau .catch() dengan Promise. Permintaan jaringan dapat gagal karena banyak alasan — koneksi buruk, error server, dll.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: 'async function fetchUser() {\n  const status = document.querySelector(\'#status\');\n  const output = document.querySelector(\'#output\');\n\n  status.textContent = "Loading...";\n\n  try {\n    const response = await fetch(\'https://jsonplaceholder.typicode.com/users/1\');\n    \n    if (!response.ok) {\n      throw new Error(`HTTP error! Status: ${response.status}`);\n    }\n\n    const user = await response.json();\n    status.textContent = "Success!";\n    output.textContent = JSON.stringify({\n      name: user.name,\n      email: user.email,\n      company: user.company.name\n    }, null, 2);\n  } catch (error) {\n    status.textContent = "Error: " + error.message;\n  }\n}\n\nfetchUser();\n',
        previewTemplate: '<div style="font-family:sans-serif; padding:16px;"><p>Status: <strong id="status">Waiting...</strong></p><pre id="output" style="background:#f7f6f3; padding:12px; border-radius:6px; font-size:13px;">Data will appear here</pre></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What does the await keyword do inside an async function?', id: 'Apa yang dilakukan kata kunci await di dalam async function?' },
        options: [
          { en: 'Pauses the entire browser', id: 'Menghentikan seluruh browser' },
          { en: 'Creates a new Promise', id: 'Membuat Promise baru' },
          { en: 'Waits for a Promise to resolve before continuing', id: 'Menunggu Promise selesai sebelum melanjutkan' },
          { en: 'Makes the function run faster', id: 'Membuat fungsi berjalan lebih cepat' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'await pauses the execution of the async function until the Promise resolves or rejects, then resumes with the resolved value — without blocking the main thread.',
          id: 'await menghentikan eksekusi async function hingga Promise selesai atau ditolak, kemudian melanjutkan dengan nilai yang diselesaikan — tanpa memblokir thread utama.'
        }
      }
    ]
  },

  // ─── JS 8 ─────────────────────────────────────────────────────────────────
  {
    id: 'js-es6',
    topicId: 'js_8',
    category: 'JavaScript',
    module: { number: 12, title: { en: 'Modern JavaScript', id: 'JavaScript Modern' } },
    title: { en: 'ES6 Features', id: 'Fitur ES6' },
    description: {
      en: 'Write modern, cleaner JavaScript using ES6+ features like destructuring, spread, and modules.',
      id: 'Tulis JavaScript yang modern dan lebih bersih menggunakan fitur ES6+ seperti destructuring, spread, dan modul.'
    },
    blocks: [
      { id: 'h1', type: 'heading', level: 2, content: { en: 'Modern JavaScript Syntax', id: 'Sintaks JavaScript Modern' } },
      {
        id: 't1', type: 'text',
        content: {
          en: 'ES6 (ECMAScript 2015) and later versions introduced many features that make JavaScript more expressive: destructuring (extract values from objects/arrays), the spread operator (...) to copy/merge, default parameters, template literals, optional chaining (?.) and nullish coalescing (??).',
          id: 'ES6 (ECMAScript 2015) dan versi selanjutnya memperkenalkan banyak fitur yang membuat JavaScript lebih ekspresif: destructuring (mengekstrak nilai dari objek/array), spread operator (...) untuk menyalin/menggabungkan, parameter default, template literal, optional chaining (?.) dan nullish coalescing (??).'
        }
      },
      {
        id: 'c1', type: 'callout', variant: 'best-practice',
        content: {
          en: 'Use optional chaining (?.) to safely access deeply nested properties: user?.address?.city will return undefined instead of throwing an error if user or address is null.',
          id: 'Gunakan optional chaining (?.) untuk mengakses properti yang sangat bersarang dengan aman: user?.address?.city akan mengembalikan undefined alih-alih melempar error jika user atau address bernilai null.'
        }
      },
      {
        id: 'e1', type: 'editor', language: 'javascript',
        initialCode: '// Destructuring\nconst { name, age, address: { city } = {} } = \n  { name: "Alice", age: 25, address: { city: "Jakarta" } };\nconsole.log(`${name}, ${age}, ${city}`);\n\n// Array destructuring\nconst [first, second, ...rest] = [1, 2, 3, 4, 5];\nconsole.log(first, second, rest);\n\n// Spread operator\nconst arr1 = [1, 2, 3];\nconst arr2 = [...arr1, 4, 5];\nconst obj1 = { a: 1, b: 2 };\nconst obj2 = { ...obj1, c: 3 };\nconsole.log(arr2);\nconsole.log(obj2);\n\n// Default parameters\nconst greet = (name = "stranger") => `Hello, ${name}!`;\nconsole.log(greet());\nconsole.log(greet("Bob"));\n\n// Optional chaining & nullish coalescing\nconst user = { profile: { bio: null } };\nconst bio = user?.profile?.bio ?? "No bio provided";\nconsole.log(bio);',
        previewTemplate: '<div id="output" style="font-family:monospace; padding:16px; background:#f7f6f3; border-radius:8px; white-space:pre-wrap;"></div>'
      },
      {
        id: 'q1', type: 'quiz',
        question: { en: 'What does the spread operator (...) do when used with arrays?', id: 'Apa yang dilakukan spread operator (...) saat digunakan dengan array?' },
        options: [
          { en: 'Sorts the array', id: 'Mengurutkan array' },
          { en: 'Spreads array elements into individual values', id: 'Menyebarkan elemen array menjadi nilai individual' },
          { en: 'Flattens nested arrays', id: 'Meratakan array bersarang' },
          { en: 'Reverses the array', id: 'Membalikkan array' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The spread operator (...) expands an array into individual elements. [...arr1, ...arr2] creates a new merged array. It also works with objects to create shallow copies.',
          id: 'Spread operator (...) memperluas array menjadi elemen individual. [...arr1, ...arr2] membuat array gabungan baru. Ini juga bekerja dengan objek untuk membuat salinan dangkal.'
        }
      }
    ]
  },
  // ─── HTML Final Project ───────────────────────────────────────────────────
  {
    id: 'html-final-project',
    topicId: 'html_project',
    category: 'HTML',
    isProject: true,
    title: { en: 'HTML Final Project', id: 'Proyek Akhir HTML' },
    description: {
      en: 'You\'ve learned all 8 HTML lessons. Now it\'s time to put your skills to the test. Pull your assigned project challenge!',
      id: 'Kamu telah mempelajari semua 8 pelajaran HTML. Sekarang saatnya menguji kemampuanmu. Tarik tantangan proyekmu!'
    },
    blocks: [],
  },

  // ─── CSS Final Project ────────────────────────────────────────────────────
  {
    id: 'css-final-project',
    topicId: 'css_project',
    category: 'CSS',
    module: { number: 11, title: { en: 'Projects', id: 'Proyek' } },
    isProject: true,
    title: { en: 'CSS Final Project', id: 'Proyek Akhir CSS' },
    description: {
      en: 'You\'ve learned all 8 CSS lessons. Now it\'s time to style something real. Pull your assigned project challenge!',
      id: 'Kamu telah mempelajari semua 8 pelajaran CSS. Sekarang saatnya menata sesuatu yang nyata. Tarik tantangan proyekmu!'
    },
    blocks: [],
  },

  // ─── JavaScript Final Project ─────────────────────────────────────────────
  {
    id: 'js-final-project',
    topicId: 'js_project',
    category: 'JavaScript',
    module: { number: 13, title: { en: 'Projects', id: 'Proyek' } },
    isProject: true,
    title: { en: 'JavaScript Final Project', id: 'Proyek Akhir JavaScript' },
    description: {
      en: 'You\'ve learned all 8 JavaScript lessons. Now it\'s time to build something interactive. Pull your assigned project challenge!',
      id: 'Kamu telah mempelajari semua 8 pelajaran JavaScript. Sekarang saatnya membangun sesuatu yang interaktif. Tarik tantangan proyekmu!'
    },
    blocks: [],
  },
];

export function getLessonTitle(lesson: Lesson, lang: Lang): string {
  return lesson.title[lang];
}
