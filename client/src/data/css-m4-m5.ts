import type { Lesson } from './lessons';

export const CSS_M4_M5_NEW: Lesson[] = [
  {
    id: 'css-display',
    topicId: 'css_n14',
    category: 'CSS',
    module: { number: 4, title: { en: 'Layout Basics', id: 'Dasar Tata Letak' } },
    title: { en: 'Display Property', id: 'Properti Display' },
    description: {
      en: 'Understand how elements are displayed on the page and how they interact with each other.',
      id: 'Pahami bagaimana elemen ditampilkan di halaman dan bagaimana mereka berinteraksi satu sama lain.'
    },
    blocks: [
      {
        id: 'kc-display',
        type: 'key-concepts',
        concepts: [
          { en: 'Block elements take up the full width and start on a new line', id: 'Elemen block mengambil lebar penuh dan dimulai pada baris baru' },
          { en: 'Inline elements only take up as much width as needed', id: 'Elemen inline hanya mengambil lebar sebanyak yang diperlukan' },
          { en: 'Inline-block allows width/height on inline elements', id: 'Inline-block memungkinkan lebar/tinggi pada elemen inline' },
          { en: 'display: none removes the element from the layout', id: 'display: none menghapus elemen dari tata letak' }
        ]
      },
      {
        id: 'text-display-1',
        type: 'text',
        content: {
          en: 'The display property is one of the most important CSS properties for layout. It determines the "type" of box an element generates.',
          id: 'Properti display adalah salah satu properti CSS paling penting untuk tata letak. Ini menentukan "tipe" kotak yang dihasilkan elemen.'
        }
      },
      {
        id: 'callout-display-tip',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Use display: inline-block when you want elements to sit side-by-side but still respect width, height, and vertical margins/padding.',
          id: 'Gunakan display: inline-block saat Anda ingin elemen duduk berdampingan tetapi tetap menghormati lebar, tinggi, dan margin/padding vertikal.'
        }
      },
      {
        id: 'editor-display',
        type: 'editor',
        language: 'css',
        initialCode: '.block-box {\n  display: block;\n  background: lightblue;\n  margin-bottom: 10px;\n}\n\n.inline-box {\n  display: inline;\n  background: lightcoral;\n}\n\n.inline-block-box {\n  display: inline-block;\n  width: 100px;\n  height: 50px;\n  background: lightgreen;\n}',
        previewTemplate: '<div class="block-box">I am a block element</div>\n<div class="block-box">I am another block</div>\n\n<span class="inline-box">I am inline</span>\n<span class="inline-box">So am I</span>\n\n<div class="inline-block-box">Inline-block</div>\n<div class="inline-block-box">Inline-block</div>'
      },
      {
        id: 'quiz-display',
        type: 'quiz',
        question: { en: 'Which display value allows an element to have a width and height but stay on the same line as other elements?', id: 'Nilai display mana yang memungkinkan elemen memiliki lebar dan tinggi tetapi tetap berada di baris yang sama dengan elemen lain?' },
        options: [
          { en: 'block', id: 'block' },
          { en: 'inline', id: 'inline' },
          { en: 'inline-block', id: 'inline-block' },
          { en: 'none', id: 'none' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'inline-block combines the features of block (respecting width/height) and inline (staying on the same line).',
          id: 'inline-block menggabungkan fitur block (menghormati lebar/tinggi) dan inline (tetap berada di baris yang sama).'
        }
      }
    ]
  },
  {
    id: 'css-position',
    topicId: 'css_n15',
    category: 'CSS',
    module: { number: 4, title: { en: 'Layout Basics', id: 'Dasar Tata Letak' } },
    title: { en: 'Position Property', id: 'Properti Position' },
    description: {
      en: 'Learn how to precisely place elements using different positioning methods.',
      id: 'Pelajari cara menempatkan elemen secara presisi menggunakan berbagai metode pemosisian.'
    },
    blocks: [
      {
        id: 'kc-position',
        type: 'key-concepts',
        concepts: [
          { en: 'Static is the default positioning', id: 'Static adalah pemosisian default' },
          { en: 'Relative positions an element relative to its normal spot', id: 'Relative memposisikan elemen relatif terhadap tempat normalnya' },
          { en: 'Absolute positions relative to the nearest positioned ancestor', id: 'Absolute memposisikan relatif terhadap leluhur terdekat yang diposisikan' },
          { en: 'Fixed and Sticky stay in view while scrolling', id: 'Fixed dan Sticky tetap terlihat saat menggulir' }
        ]
      },
      {
        id: 'text-position-1',
        type: 'text',
        content: {
          en: 'The position property specifies the type of positioning method used for an element. Once positioned, you use top, bottom, left, and right to move it.',
          id: 'Properti position menentukan jenis metode pemosisian yang digunakan untuk elemen. Setelah diposisikan, Anda menggunakan top, bottom, left, dan right untuk memindahkannya.'
        }
      },
      {
        id: 'callout-position-note',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'For absolute positioning to work relative to a specific container, that container must have position: relative (or any value other than static).',
          id: 'Agar pemosisian absolute berfungsi relatif terhadap kontainer tertentu, kontainer tersebut harus memiliki position: relative (atau nilai apa pun selain static).'
        }
      },
      {
        id: 'editor-position',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  position: relative;\n  width: 200px;\n  height: 200px;\n  background: #eee;\n  border: 1px solid #ccc;\n}\n\n.absolute-box {\n  position: absolute;\n  bottom: 10px;\n  right: 10px;\n  background: orange;\n  padding: 10px;\n}\n\n.sticky-box {\n  position: sticky;\n  top: 0;\n  background: gold;\n  padding: 5px;\n  z-index: 10;\n}',
        previewTemplate: '<div style="height: 100px; overflow-y: scroll; border: 1px solid black;">\n  <div class="sticky-box">I am sticky!</div>\n  <div class="container">\n    Relative Container\n    <div class="absolute-box">Absolute</div>\n  </div>\n  <div style="height: 500px;">Scroll down to see sticky in action</div>\n</div>'
      },
      {
        id: 'quiz-position',
        type: 'quiz',
        question: { en: 'Which position value keeps an element in the same place even when the page is scrolled?', id: 'Nilai position mana yang menjaga elemen tetap di tempat yang sama bahkan saat halaman digulir?' },
        options: [
          { en: 'relative', id: 'relative' },
          { en: 'absolute', id: 'absolute' },
          { en: 'fixed', id: 'fixed' },
          { en: 'static', id: 'static' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'position: fixed positions an element relative to the viewport, so it stays in the same place during scrolling.',
          id: 'position: fixed memposisikan elemen relatif terhadap viewport, sehingga tetap di tempat yang sama selama pengguliran.'
        }
      }
    ]
  },
  {
    id: 'css-z-index',
    topicId: 'css_n16',
    category: 'CSS',
    module: { number: 4, title: { en: 'Layout Basics', id: 'Dasar Tata Letak' } },
    title: { en: 'Z-Index', id: 'Z-Index' },
    description: {
      en: 'Control the stack order of elements that overlap.',
      id: 'Kontrol urutan tumpukan elemen yang tumpang tindih.'
    },
    blocks: [
      {
        id: 'kc-zindex',
        type: 'key-concepts',
        concepts: [
          { en: 'z-index only works on positioned elements', id: 'z-index hanya berfungsi pada elemen yang diposisikan' },
          { en: 'Higher values stack on top of lower values', id: 'Nilai yang lebih tinggi menumpuk di atas nilai yang lebih rendah' },
          { en: 'Stacking contexts are created by certain properties', id: 'Konteks penumpukan dibuat oleh properti tertentu' }
        ]
      },
      {
        id: 'text-zindex-1',
        type: 'text',
        content: {
          en: 'When elements overlap, z-index determines which one appears "closer" to the viewer. It works like layers in a design tool.',
          id: 'Ketika elemen tumpang tindih, z-index menentukan mana yang muncul "lebih dekat" ke pemirsa. Ini bekerja seperti lapisan dalam alat desain.'
        }
      },
      {
        id: 'callout-zindex-warning',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'If z-index isn\'t working, check if the element has a position value like relative, absolute, or fixed. It won\'t work on position: static!',
          id: 'Jika z-index tidak berfungsi, periksa apakah elemen memiliki nilai position seperti relative, absolute, atau fixed. Ini tidak akan berfungsi pada position: static!'
        }
      },
      {
        id: 'editor-zindex',
        type: 'editor',
        language: 'css',
        initialCode: '.box {\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  padding: 10px;\n}\n\n.red {\n  background: red;\n  top: 0;\n  left: 0;\n  z-index: 2;\n}\n\n.blue {\n  background: blue;\n  top: 40px;\n  left: 40px;\n  z-index: 1;\n}',
        previewTemplate: '<div style="position: relative; height: 150px;">\n  <div class="box red">Red (z:2)</div>\n  <div class="box blue">Blue (z:1)</div>\n</div>'
      },
      {
        id: 'quiz-zindex',
        type: 'quiz',
        question: { en: 'What is required for z-index to take effect?', id: 'Apa yang diperlukan agar z-index berpengaruh?' },
        options: [
          { en: 'The element must be a <div>', id: 'Elemen harus berupa <div>' },
          { en: 'The element must have a background color', id: 'Elemen harus memiliki warna latar belakang' },
          { en: 'The element must be positioned (not static)', id: 'Elemen harus diposisikan (bukan static)' },
          { en: 'The element must be hidden', id: 'Elemen harus disembunyikan' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'z-index only applies to elements that have a position property other than static.',
          id: 'z-index hanya berlaku untuk elemen yang memiliki properti position selain static.'
        }
      }
    ]
  },
  {
    id: 'css-flex-direction',
    topicId: 'css_n17',
    category: 'CSS',
    module: { number: 5, title: { en: 'Flexbox', id: 'Flexbox' } },
    title: { en: 'Flex Direction', id: 'Arah Flex' },
    description: {
      en: 'Learn how to control the direction of items within a flex container.',
      id: 'Pelajari cara mengontrol arah item dalam kontainer flex.'
    },
    blocks: [
      {
        id: 'kc-flex-dir',
        type: 'key-concepts',
        concepts: [
          { en: 'display: flex turns on flexbox for a container', id: 'display: flex mengaktifkan flexbox untuk kontainer' },
          { en: 'flex-direction: row is the default (horizontal)', id: 'flex-direction: row adalah default (horizontal)' },
          { en: 'flex-direction: column stacks items vertically', id: 'flex-direction: column menumpuk item secara vertikal' },
          { en: 'Main axis vs. Cross axis concepts', id: 'Konsep Sumbu utama vs. Sumbu silang' }
        ]
      },
      {
        id: 'text-flex-dir-1',
        type: 'text',
        content: {
          en: 'Flexbox is a one-dimensional layout model. The flex-direction property defines the main axis, determining if items flow in a row or a column.',
          id: 'Flexbox adalah model tata letak satu dimensi. Properti flex-direction mendefinisikan sumbu utama, menentukan apakah item mengalir dalam baris atau kolom.'
        }
      },
      {
        id: 'callout-flex-dir-tip',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'When you change flex-direction to column, the main axis becomes vertical, and justify-content will control vertical alignment.',
          id: 'Saat Anda mengubah flex-direction menjadi column, sumbu utama menjadi vertikal, dan justify-content akan mengontrol perataan vertikal.'
        }
      },
      {
        id: 'editor-flex-dir',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: flex;\n  flex-direction: row; /* Try changing to column */\n  gap: 10px;\n  padding: 10px;\n  background: #f0f0f0;\n}\n\n.item {\n  background: royalblue;\n  color: white;\n  padding: 20px;\n  text-align: center;\n}',
        previewTemplate: '<div class="container">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n</div>'
      },
      {
        id: 'quiz-flex-dir',
        type: 'quiz',
        question: { en: 'What is the default value of flex-direction?', id: 'Apa nilai default dari flex-direction?' },
        options: [
          { en: 'column', id: 'column' },
          { en: 'row', id: 'row' },
          { en: 'row-reverse', id: 'row-reverse' },
          { en: 'stack', id: 'stack' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The default direction for flex items is row (left to right in LTR languages).',
          id: 'Arah default untuk item flex adalah row (kiri ke kanan dalam bahasa LTR).'
        }
      }
    ]
  },
  {
    id: 'css-justify-content',
    topicId: 'css_n18',
    category: 'CSS',
    module: { number: 5, title: { en: 'Flexbox', id: 'Flexbox' } },
    title: { en: 'Justify Content', id: 'Perataan Konten' },
    description: {
      en: 'Align flex items along the main axis.',
      id: 'Ratakan item flex di sepanjang sumbu utama.'
    },
    blocks: [
      {
        id: 'kc-justify',
        type: 'key-concepts',
        concepts: [
          { en: 'justify-content works on the main axis', id: 'justify-content bekerja pada sumbu utama' },
          { en: 'center, flex-start, and flex-end align items', id: 'center, flex-start, dan flex-end meratakan item' },
          { en: 'space-between and space-around distribute extra space', id: 'space-between dan space-around mendistribusikan ruang ekstra' }
        ]
      },
      {
        id: 'text-justify-1',
        type: 'text',
        content: {
          en: 'Use justify-content to define how the browser distributes space between and around content items along the main axis of a flex container.',
          id: 'Gunakan justify-content untuk menentukan bagaimana browser mendistribusikan ruang di antara dan di sekitar item konten di sepanjang sumbu utama kontainer flex.'
        }
      },
      {
        id: 'callout-justify-best',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Use space-between for navigation bars to push the logo to the left and links to the right.',
          id: 'Gunakan space-between untuk bilah navigasi untuk mendorong logo ke kiri dan tautan ke kanan.'
        }
      },
      {
        id: 'editor-justify',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: flex;\n  justify-content: space-between; /* Try: center, flex-end, space-around */\n  background: #eee;\n  padding: 10px;\n}\n\n.item {\n  background: purple;\n  color: white;\n  padding: 15px;\n}',
        previewTemplate: '<div class="container">\n  <div class="item">Item 1</div>\n  <div class="item">Item 2</div>\n  <div class="item">Item 3</div>\n</div>'
      },
      {
        id: 'quiz-justify',
        type: 'quiz',
        question: { en: 'Which value of justify-content puts an equal amount of space between items, but no space at the edges?', id: 'Nilai justify-content mana yang menempatkan jumlah ruang yang sama di antara item, tetapi tidak ada ruang di bagian tepi?' },
        options: [
          { en: 'space-around', id: 'space-around' },
          { en: 'space-evenly', id: 'space-evenly' },
          { en: 'space-between', id: 'space-between' },
          { en: 'center', id: 'center' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'space-between distributes items evenly; the first item is at the start, the last item is at the end.',
          id: 'space-between mendistribusikan item secara merata; item pertama ada di awal, item terakhir ada di akhir.'
        }
      }
    ]
  },
  {
    id: 'css-align-items',
    topicId: 'css_n19',
    category: 'CSS',
    module: { number: 5, title: { en: 'Flexbox', id: 'Flexbox' } },
    title: { en: 'Align Items', id: 'Perataan Item' },
    description: {
      en: 'Align flex items along the cross axis.',
      id: 'Ratakan item flex di sepanjang sumbu silang.'
    },
    blocks: [
      {
        id: 'kc-align',
        type: 'key-concepts',
        concepts: [
          { en: 'align-items works on the cross axis', id: 'align-items bekerja pada sumbu silang' },
          { en: 'stretch is the default behavior', id: 'stretch adalah perilaku default' },
          { en: 'center vertically centers items in a row', id: 'center memusatkan item secara vertikal dalam satu baris' }
        ]
      },
      {
        id: 'text-align-1',
        type: 'text',
        content: {
          en: 'The align-items property defines the default behavior for how flex items are laid out along the cross axis (perpendicular to the main axis).',
          id: 'Properti align-items mendefinisikan perilaku default tentang bagaimana item flex diletakkan di sepanjang sumbu silang (tegak lurus dengan sumbu utama).'
        }
      },
      {
        id: 'callout-align-tip',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'To perfectly center an item both horizontally and vertically, use justify-content: center and align-items: center on the container.',
          id: 'Untuk memusatkan item secara sempurna baik secara horizontal maupun vertikal, gunakan justify-content: center dan align-items: center pada kontainer.'
        }
      },
      {
        id: 'editor-align',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: flex;\n  height: 150px;\n  align-items: center; /* Try: flex-start, flex-end, stretch */\n  background: #ddd;\n}\n\n.item {\n  background: teal;\n  color: white;\n  padding: 10px;\n  margin: 5px;\n}',
        previewTemplate: '<div class="container">\n  <div class="item">Short</div>\n  <div class="item">I am a bit taller</div>\n  <div class="item">Centered!</div>\n</div>'
      },
      {
        id: 'quiz-align',
        type: 'quiz',
        question: { en: 'What is the default value of align-items?', id: 'Apa nilai default dari align-items?' },
        options: [
          { en: 'center', id: 'center' },
          { en: 'flex-start', id: 'flex-start' },
          { en: 'stretch', id: 'stretch' },
          { en: 'baseline', id: 'baseline' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'By default, flex items stretch to fill the container\'s cross-axis height.',
          id: 'Secara default, item flex meregang untuk mengisi tinggi sumbu silang kontainer.'
        }
      }
    ]
  },
  {
    id: 'css-flex-wrap',
    topicId: 'css_n20',
    category: 'CSS',
    module: { number: 5, title: { en: 'Flexbox', id: 'Flexbox' } },
    title: { en: 'Flex Wrap & Grow', id: 'Bungkus & Tumbuh Flex' },
    description: {
      en: 'Control how items wrap and how they grow to fill space.',
      id: 'Kontrol bagaimana item dibungkus dan bagaimana mereka tumbuh untuk mengisi ruang.'
    },
    blocks: [
      {
        id: 'kc-wrap-grow',
        type: 'key-concepts',
        concepts: [
          { en: 'flex-wrap allows items to move to a new line', id: 'flex-wrap memungkinkan item untuk pindah ke baris baru' },
          { en: 'flex-grow determines how items expand', id: 'flex-grow menentukan bagaimana item mengembang' },
          { en: 'flex shorthand: grow shrink basis', id: 'singkatan flex: grow shrink basis' }
        ]
      },
      {
        id: 'text-wrap-grow-1',
        type: 'text',
        content: {
          en: 'By default, flex items will try to fit onto one line. flex-wrap lets them wrap into multiple lines. flex-grow allows items to take up remaining space.',
          id: 'Secara default, item flex akan mencoba masuk ke dalam satu baris. flex-wrap memungkinkan mereka terbungkus menjadi beberapa baris. flex-grow memungkinkan item mengambil ruang yang tersisa.'
        }
      },
      {
        id: 'callout-flex-shorthand',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Instead of setting grow, shrink, and basis separately, use the flex shorthand: flex: 1 0 auto;',
          id: 'Alih-alih menyetel grow, shrink, dan basis secara terpisah, gunakan singkatan flex: flex: 1 0 auto;'
        }
      },
      {
        id: 'editor-wrap-grow',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n\n.item {\n  flex: 1; /* Each item grows to fill space */\n  min-width: 100px;\n  background: darkorange;\n  color: white;\n  padding: 20px;\n  text-align: center;\n}',
        previewTemplate: '<div class="container">\n  <div class="item">Item 1</div>\n  <div class="item">Item 2</div>\n  <div class="item">Item 3</div>\n  <div class="item">Item 4</div>\n</div>'
      },
      {
        id: 'quiz-wrap-grow',
        type: 'quiz',
        question: { en: 'If an item has flex-grow: 1 and its siblings have flex-grow: 0, what happens?', id: 'Jika sebuah item memiliki flex-grow: 1 dan saudara-saudaranya memiliki flex-grow: 0, apa yang terjadi?' },
        options: [
          { en: 'The item disappears', id: 'Item menghilang' },
          { en: 'The item takes up all remaining available space', id: 'Item mengambil semua ruang yang tersisa' },
          { en: 'The item shrinks to its content size', id: 'Item menyusut ke ukuran kontennya' },
          { en: 'The layout breaks', id: 'Tata letak rusak' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'flex-grow: 1 tells the item to expand and fill any unused space in the flex container.',
          id: 'flex-grow: 1 memberi tahu item untuk mengembang dan mengisi ruang yang tidak digunakan dalam kontainer flex.'
        }
      }
    ]
  }
];
