import type { Lesson } from './lessons';

export const CSS_M1_NEW: Lesson[] = [
  {
    id: 'css-what-is-css',
    topicId: 'css_n01',
    category: 'CSS',
    module: { number: 1, title: { en: 'CSS Fundamentals', id: 'Fundamental CSS' } },
    title: { en: 'What is CSS', id: 'Apa itu CSS' },
    description: {
      en: 'Learn about Cascading Style Sheets and how they bring life to web pages.',
      id: 'Pelajari tentang Cascading Style Sheets dan bagaimana mereka menghidupkan halaman web.'
    },
    blocks: [
      {
        id: 'css-what-is-css-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'CSS stands for Cascading Style Sheets', id: 'CSS adalah singkatan dari Cascading Style Sheets' },
          { en: 'It defines the presentation of HTML elements', id: 'Ini menentukan presentasi elemen HTML' },
          { en: 'CSS separates content from design', id: 'CSS memisahkan konten dari desain' },
          { en: 'It can be applied inline, internally, or externally', id: 'Ini dapat diterapkan secara inline, internal, atau eksternal' }
        ]
      },
      {
        id: 'css-what-is-css-text-1',
        type: 'text',
        content: {
          en: 'CSS is the language used to style the visual presentation of a web page. While HTML provides the structure (the "skeleton"), CSS provides the skin, colors, fonts, and layout.',
          id: 'CSS adalah bahasa yang digunakan untuk menyetel presentasi visual halaman web. Sementara HTML menyediakan struktur ("kerangka"), CSS menyediakan kulit, warna, font, dan tata letak.'
        }
      },
      {
        id: 'css-what-is-css-text-2',
        type: 'text',
        content: {
          en: 'Browsers read CSS rules and apply them to the corresponding HTML elements to render the final visual result on your screen.',
          id: 'Browser membaca aturan CSS dan menerapkannya pada elemen HTML yang sesuai untuk merender hasil visual akhir di layar Anda.'
        }
      },
      {
        id: 'css-what-is-css-callout',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Using external CSS files is the best practice as it allows you to style multiple pages with a single file.',
          id: 'Menggunakan file CSS eksternal adalah praktik terbaik karena memungkinkan Anda menyetel gaya beberapa halaman dengan satu file.'
        }
      },
      {
        id: 'css-what-is-css-editor',
        type: 'editor',
        language: 'css',
        initialCode: 'h1 {\n  color: #3b82f6;\n  text-align: center;\n}\n\np {\n  font-family: sans-serif;\n  line-height: 1.6;\n  color: #4b5563;\n}',
        previewTemplate: '<h1>Hello CSS!</h1>\n<p>This paragraph is styled using CSS properties like color, text-align, and font-family.</p>'
      },
      {
        id: 'css-what-is-css-quiz',
        type: 'quiz',
        question: { en: 'What does CSS stand for?', id: 'Apa kepanjangan dari CSS?' },
        options: [
          { en: 'Creative Style Sheets', id: 'Creative Style Sheets' },
          { en: 'Cascading Style Sheets', id: 'Cascading Style Sheets' },
          { en: 'Computer Style Sheets', id: 'Computer Style Sheets' },
          { en: 'Colorful Style Sheets', id: 'Colorful Style Sheets' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'CSS stands for Cascading Style Sheets, referring to how styles "cascade" from one priority level to another.',
          id: 'CSS adalah singkatan dari Cascading Style Sheets, merujuk pada bagaimana gaya "turun" (cascade) dari satu tingkat prioritas ke tingkat lainnya.'
        }
      }
    ]
  },
  {
    id: 'css-how-css-works',
    topicId: 'css_n02',
    category: 'CSS',
    module: { number: 1, title: { en: 'CSS Fundamentals', id: 'Fundamental CSS' } },
    title: { en: 'How CSS Works', id: 'Cara Kerja CSS' },
    description: {
      en: 'Understand the core principles: the cascade, specificity, and inheritance.',
      id: 'Pahami prinsip-prinsip inti: cascade, spesifisitas, dan pewarisan.'
    },
    blocks: [
      {
        id: 'css-how-css-works-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'The Cascade determines which rules take precedence', id: 'Cascade menentukan aturan mana yang diprioritaskan' },
          { en: 'Specificity calculates the weight of different selectors', id: 'Spesifisitas menghitung bobot pemilih yang berbeda' },
          { en: 'Inheritance allows children to inherit styles from parents', id: 'Pewarisan memungkinkan anak mewarisi gaya dari orang tua' },
          { en: 'CSS rules consist of a selector and a declaration block', id: 'Aturan CSS terdiri dari pemilih dan blok deklarasi' }
        ]
      },
      {
        id: 'css-how-css-works-text-1',
        type: 'text',
        content: {
          en: 'When multiple CSS rules apply to the same element, the browser uses the Cascade to decide which one to use based on source order, specificity, and importance.',
          id: 'Ketika beberapa aturan CSS berlaku untuk elemen yang sama, browser menggunakan Cascade untuk memutuskan mana yang akan digunakan berdasarkan urutan sumber, spesifisitas, dan kepentingan.'
        }
      },
      {
        id: 'css-how-css-works-text-2',
        type: 'text',
        content: {
          en: 'Specificity is a score assigned to a CSS selector; the more specific a selector is, the higher its priority. Inheritance means some properties, like font-family, are automatically passed down to child elements.',
          id: 'Spesifisitas adalah skor yang diberikan pada pemilih CSS; semakin spesifik suatu pemilih, semakin tinggi prioritasnya. Pewarisan berarti beberapa properti, seperti font-family, secara otomatis diteruskan ke elemen anak.'
        }
      },
      {
        id: 'css-how-css-works-callout',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'An ID selector is more specific than a class selector, which is more specific than an element selector.',
          id: 'Pemilih ID lebih spesifik daripada pemilih kelas, yang lebih spesifik daripada pemilih elemen.'
        }
      },
      {
        id: 'css-how-css-works-editor',
        type: 'editor',
        language: 'css',
        initialCode: '/* Specificity: Class (.blue-text) beats Element (p) */\n.blue-text {\n  color: blue;\n}\n\np {\n  color: red;\n}\n\n/* Inheritance: p inherits color from div */\n.parent {\n  color: green;\n  border: 1px solid black;\n}',
        previewTemplate: '<div class="parent">\n  <p>I inherit green color from my parent.</p>\n  <p class="blue-text">I am blue because classes are more specific than element tags.</p>\n</div>'
      },
      {
        id: 'css-how-css-works-quiz',
        type: 'quiz',
        question: { en: 'Which selector has the highest specificity?', id: 'Pemilih mana yang memiliki spesifisitas tertinggi?' },
        options: [
          { en: 'Element selector (e.g., p)', id: 'Pemilih elemen (misalnya, p)' },
          { en: 'Class selector (e.g., .my-class)', id: 'Pemilih kelas (misalnya, .my-class)' },
          { en: 'ID selector (e.g., #my-id)', id: 'Pemilih ID (misalnya, #my-id)' },
          { en: 'Universal selector (*)', id: 'Pemilih universal (*)' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'ID selectors have higher specificity than class and element selectors.',
          id: 'Pemilih ID memiliki spesifisitas yang lebih tinggi daripada pemilih kelas dan elemen.'
        }
      }
    ]
  },
  {
    id: 'css-syntax',
    topicId: 'css_n03',
    category: 'CSS',
    module: { number: 1, title: { en: 'CSS Fundamentals', id: 'Fundamental CSS' } },
    title: { en: 'CSS Syntax', id: 'Sintaksis CSS' },
    description: {
      en: 'Master the basic structure of CSS rules and declarations.',
      id: 'Kuasai struktur dasar aturan dan deklarasi CSS.'
    },
    blocks: [
      {
        id: 'css-syntax-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Selectors point to the HTML element you want to style', id: 'Pemilih menunjuk ke elemen HTML yang ingin Anda gayakan' },
          { en: 'Declaration blocks contain one or more declarations separated by semicolons', id: 'Blok deklarasi berisi satu atau lebih deklarasi yang dipisahkan oleh titik koma' },
          { en: 'Each declaration includes a property name and a value', id: 'Setiap deklarasi menyertakan nama properti dan nilai' },
          { en: 'CSS comments start with /* and end with */', id: 'Komentar CSS dimulai dengan /* dan diakhiri dengan */' }
        ]
      },
      {
        id: 'css-syntax-text-1',
        type: 'text',
        content: {
          en: 'A CSS rule-set consists of a selector and a declaration block. The selector points to the HTML element, and the declaration block contains the style rules.',
          id: 'Satu set aturan CSS terdiri dari pemilih dan blok deklarasi. Pemilih menunjuk ke elemen HTML, dan blok deklarasi berisi aturan gaya.'
        }
      },
      {
        id: 'css-syntax-text-2',
        type: 'text',
        content: {
          en: 'You can group selectors by separating them with commas to apply the same styles to multiple elements at once.',
          id: 'Anda dapat mengelompokkan pemilih dengan memisahkannya dengan koma untuk menerapkan gaya yang sama ke beberapa elemen sekaligus.'
        }
      },
      {
        id: 'css-syntax-callout',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Always end your declarations with a semicolon, even if it is the last one in the block.',
          id: 'Selalu akhiri deklarasi Anda dengan titik koma, meskipun itu yang terakhir dalam blok.'
        }
      },
      {
        id: 'css-syntax-editor',
        type: 'editor',
        language: 'css',
        initialCode: '/* This is a CSS comment */\nh1, h2 {\n  color: #1e40af;\n  text-transform: uppercase;\n}\n\n.highlight {\n  background-color: #fef08a;\n  padding: 5px;\n}',
        previewTemplate: '<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<p>Some text with a <span class="highlight">highlighted</span> word.</p>'
      },
      {
        id: 'css-syntax-quiz',
        type: 'quiz',
        question: { en: 'How do you add a comment in CSS?', id: 'Bagaimana cara menambahkan komentar di CSS?' },
        options: [
          { en: '// this is a comment', id: '// ini adalah komentar' },
          { en: '<!-- this is a comment -->', id: '<!-- ini adalah komentar -->' },
          { en: '/* this is a comment */', id: '/* ini adalah komentar */' },
          { en: '# this is a comment', id: '# ini adalah komentar' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'CSS comments use the /* comment */ syntax.',
          id: 'Komentar CSS menggunakan sintaks /* komentar */.'
        }
      }
    ]
  },
  {
    id: 'css-units',
    topicId: 'css_n04',
    category: 'CSS',
    module: { number: 1, title: { en: 'CSS Fundamentals', id: 'Fundamental CSS' } },
    title: { en: 'CSS Units', id: 'Satuan CSS' },
    description: {
      en: 'Learn the difference between absolute and relative units for flexible layouts.',
      id: 'Pelajari perbedaan antara satuan absolut dan relatif untuk tata letak yang fleksibel.'
    },
    blocks: [
      {
        id: 'css-units-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Pixels (px) are absolute units', id: 'Piksel (px) adalah satuan absolut' },
          { en: 'em and rem are relative to font sizes', id: 'em dan rem relatif terhadap ukuran font' },
          { en: 'Percentages (%) are relative to the parent element', id: 'Persentase (%) relatif terhadap elemen induk' },
          { en: 'Viewport units (vw, vh) are relative to the screen size', id: 'Satuan viewport (vw, vh) relatif terhadap ukuran layar' }
        ]
      },
      {
        id: 'css-units-text-1',
        type: 'text',
        content: {
          en: 'CSS has two types of lengths: absolute and relative. Absolute units like px are fixed, while relative units like em, rem, and % scale based on other values.',
          id: 'CSS memiliki dua jenis panjang: absolut dan relatif. Satuan absolut seperti px bersifat tetap, sedangkan satuan relatif seperti em, rem, dan % berubah skala berdasarkan nilai lain.'
        }
      },
      {
        id: 'css-units-text-2',
        type: 'text',
        content: {
          en: 'Relative units are crucial for responsive design, allowing layouts to adapt to different screen sizes and user preferences (like browser font size settings).',
          id: 'Satuan relatif sangat penting untuk desain responsif, memungkinkan tata letak untuk beradaptasi dengan berbagai ukuran layar dan preferensi pengguna (seperti pengaturan ukuran font browser).'
        }
      },
      {
        id: 'css-units-callout',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Using rem for font sizes is generally preferred as it respects the user\'s default browser settings.',
          id: 'Menggunakan rem untuk ukuran font umumnya lebih disukai karena menghormati pengaturan default browser pengguna.'
        }
      },
      {
        id: 'css-units-editor',
        type: 'editor',
        language: 'css',
        initialCode: '.box-px {\n  width: 200px;\n  background: lightblue;\n  margin-bottom: 10px;\n}\n\n.box-percent {\n  width: 50%;\n  background: lightgreen;\n  margin-bottom: 10px;\n}\n\n.text-rem {\n  font-size: 1.5rem;\n}',
        previewTemplate: '<div class="box-px">Fixed 200px width</div>\n<div class="box-percent">Flexible 50% width</div>\n<p class="text-rem">Text with 1.5rem size</p>'
      },
      {
        id: 'css-units-quiz',
        type: 'quiz',
        question: { en: 'Which unit is relative to the font-size of the root element?', id: 'Satuan mana yang relatif terhadap ukuran font elemen root?' },
        options: [
          { en: 'px', id: 'px' },
          { en: 'em', id: 'em' },
          { en: 'rem', id: 'rem' },
          { en: 'vh', id: 'vh' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The rem unit stands for "root em" and is relative to the font-size of the <html> element.',
          id: 'Satuan rem singkatan dari "root em" dan relatif terhadap ukuran font dari elemen <html>.'
        }
      }
    ]
  }
];
