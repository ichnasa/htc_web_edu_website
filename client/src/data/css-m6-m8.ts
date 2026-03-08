import type { Lesson } from './lessons';

export const CSS_M6_M8_NEW: Lesson[] = [
  {
    id: 'css-grid-columns-rows',
    topicId: 'css_n21',
    category: 'CSS',
    module: { number: 6, title: { en: 'CSS Grid', id: 'CSS Grid' } },
    title: { en: 'Grid Columns & Rows', id: 'Kolom & Baris Grid' },
    description: {
      en: 'Learn how to define the structure of a grid using columns and rows.',
      id: 'Pelajari cara mendefinisikan struktur grid menggunakan kolom dan baris.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'grid-template-columns and grid-template-rows define the grid structure', id: 'grid-template-columns dan grid-template-rows mendefinisikan struktur grid' },
          { en: 'The fr unit represents a fraction of the available space', id: 'Unit fr mewakili sebagian dari ruang yang tersedia' },
          { en: 'repeat() function simplifies defining multiple tracks', id: 'Fungsi repeat() menyederhanakan pendefinisian beberapa track' },
          { en: 'auto-fill and auto-fit create responsive layouts without media queries', id: 'auto-fill dan auto-fit membuat tata letak responsif tanpa media query' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'CSS Grid is a 2D layout system that allows you to align content into columns and rows. You start by setting display: grid on a container, then define tracks using grid-template-columns and grid-template-rows.',
          id: 'CSS Grid adalah sistem tata letak 2D yang memungkinkan Anda menyelaraskan konten ke dalam kolom dan baris. Anda memulai dengan menyetel display: grid pada kontainer, lalu mendefinisikan track menggunakan grid-template-columns dan grid-template-rows.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Use the fractional unit (fr) to create flexible tracks that grow and shrink to fill available space.',
          id: 'Gunakan unit fraksional (fr) untuk membuat track fleksibel yang membesar dan mengecil untuk mengisi ruang yang tersedia.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: 100px 200px;\n  gap: 10px;\n}\n\n.item {\n  background: #3b82f6;\n  color: white;\n  padding: 20px;\n  border-radius: 4px;\n}',
        previewTemplate: '<div class="container">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n  <div class="item">5</div>\n  <div class="item">6</div>\n</div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which property is used to define the number and size of columns in a grid?', id: 'Properti mana yang digunakan untuk mendefinisikan jumlah dan ukuran kolom dalam sebuah grid?' },
        options: [
          { en: 'grid-columns', id: 'grid-columns' },
          { en: 'grid-template-columns', id: 'grid-template-columns' },
          { en: 'columns-template', id: 'columns-template' },
          { en: 'grid-layout-columns', id: 'grid-layout-columns' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'grid-template-columns is used to specify the tracks of the columns in a grid container.',
          id: 'grid-template-columns digunakan untuk menentukan track kolom dalam kontainer grid.'
        }
      }
    ]
  },
  {
    id: 'css-grid-areas',
    topicId: 'css_n22',
    category: 'CSS',
    module: { number: 6, title: { en: 'CSS Grid', id: 'CSS Grid' } },
    title: { en: 'Grid Template Areas', id: 'Area Template Grid' },
    description: {
      en: 'Use named grid areas to create complex layouts visually.',
      id: 'Gunakan area grid bernama untuk membuat tata letak kompleks secara visual.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'grid-template-areas allows you to name sections of your grid', id: 'grid-template-areas memungkinkan Anda menamai bagian-bagian grid Anda' },
          { en: 'grid-area is used on children to place them in named areas', id: 'grid-area digunakan pada elemen anak untuk menempatkannya di area bernama' },
          { en: 'This approach provides a visual map of the layout in your CSS', id: 'Pendekatan ini memberikan peta visual tata letak dalam CSS Anda' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Grid template areas provide a highly readable way to structure layouts. By defining a "map" of names, you can easily move elements around without changing the HTML order.',
          id: 'Area template grid memberikan cara yang sangat mudah dibaca untuk menyusun tata letak. Dengan mendefinisikan "peta" nama, Anda dapat dengan mudah memindahkan elemen tanpa mengubah urutan HTML.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Each row in grid-template-areas is defined by a string, and each cell is separated by a space.',
          id: 'Setiap baris dalam grid-template-areas didefinisikan oleh sebuah string, dan setiap sel dipisahkan oleh spasi.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: grid;\n  grid-template-columns: 1fr 3fr;\n  grid-template-areas: \n    "header header"\n    "sidebar content"\n    "footer footer";\n  gap: 10px;\n}\n\n.header { grid-area: header; background: #ef4444; }\n.sidebar { grid-area: sidebar; background: #10b981; }\n.content { grid-area: content; background: #3b82f6; }\n.footer { grid-area: footer; background: #f59e0b; }\n\n.item {\n  padding: 20px;\n  color: white;\n  border-radius: 4px;\n}',
        previewTemplate: '<div class="container">\n  <div class="item header">Header</div>\n  <div class="item sidebar">Sidebar</div>\n  <div class="item content">Main Content</div>\n  <div class="item footer">Footer</div>\n</div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What property is used on a grid item to place it in a named grid area?', id: 'Properti apa yang digunakan pada item grid untuk menempatkannya di area grid bernama?' },
        options: [
          { en: 'grid-place', id: 'grid-place' },
          { en: 'grid-area', id: 'grid-area' },
          { en: 'area-name', id: 'area-name' },
          { en: 'grid-name', id: 'grid-name' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The grid-area property is used to assign an item to a specific named area defined in grid-template-areas.',
          id: 'Properti grid-area digunakan untuk menetapkan item ke area bernama tertentu yang didefinisikan dalam grid-template-areas.'
        }
      }
    ]
  },
  {
    id: 'css-grid-gap',
    topicId: 'css_n23',
    category: 'CSS',
    module: { number: 6, title: { en: 'CSS Grid', id: 'CSS Grid' } },
    title: { en: 'Grid Gap & Alignment', id: 'Gap & Penyelarasan Grid' },
    description: {
      en: 'Master spacing and alignment of items within your grid.',
      id: 'Kuasai pemberian jarak dan penyelarasan item di dalam grid Anda.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'gap (row-gap, column-gap) sets spacing between tracks', id: 'gap (row-gap, column-gap) mengatur jarak antar track' },
          { en: 'justify-items and align-items control alignment within cells', id: 'justify-items dan align-items mengontrol penyelarasan di dalam sel' },
          { en: 'justify-content and align-content align the entire grid inside the container', id: 'justify-content dan align-content menyelaraskan seluruh grid di dalam kontainer' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Managing space in a grid is easy with the gap property. To align items within their allocated space, you use alignment properties similar to Flexbox.',
          id: 'Mengelola ruang dalam grid sangat mudah dengan properti gap. Untuk menyelaraskan item di dalam ruang yang dialokasikan, Anda menggunakan properti penyelarasan yang mirip dengan Flexbox.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Use gap instead of margins on grid items to ensure consistent spacing that doesn\'t affect the edges of the grid.',
          id: 'Gunakan gap alih-alih margin pada item grid untuk memastikan jarak yang konsisten yang tidak mempengaruhi tepi grid.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  display: grid;\n  grid-template-columns: repeat(2, 150px);\n  grid-template-rows: repeat(2, 100px);\n  gap: 20px;\n  justify-content: center;\n  align-items: center;\n  height: 300px;\n  border: 2px dashed #ccc;\n}\n\n.item {\n  background: #8b5cf6;\n  color: white;\n  width: 50px;\n  height: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}',
        previewTemplate: '<div class="container">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n</div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which property sets the space between both rows and columns in a grid?', id: 'Properti mana yang mengatur jarak antara baris dan kolom dalam sebuah grid?' },
        options: [
          { en: 'spacing', id: 'spacing' },
          { en: 'margin', id: 'margin' },
          { en: 'gap', id: 'gap' },
          { en: 'grid-padding', id: 'grid-padding' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The gap property is a shorthand for row-gap and column-gap.',
          id: 'Properti gap adalah singkatan dari row-gap dan column-gap.'
        }
      }
    ]
  },
  {
    id: 'css-mobile-first',
    topicId: 'css_n24',
    category: 'CSS',
    module: { number: 7, title: { en: 'Responsive Design', id: 'Desain Responsif' } },
    title: { en: 'Mobile First Design', id: 'Desain Mobile First' },
    description: {
      en: 'Learn why starting with small screens leads to better, cleaner code.',
      id: 'Pelajari mengapa memulai dengan layar kecil menghasilkan kode yang lebih baik dan lebih bersih.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Mobile-first means writing base styles for mobile and adding complexity for larger screens', id: 'Mobile-first berarti menulis gaya dasar untuk seluler dan menambahkan kompleksitas untuk layar yang lebih besar' },
          { en: 'Use min-width media queries to target progressively larger devices', id: 'Gunakan media query min-width untuk menargetkan perangkat yang semakin besar' },
          { en: 'It reduces code duplication and improves performance on mobile devices', id: 'Ini mengurangi duplikasi kode dan meningkatkan performa pada perangkat seluler' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Mobile-first design is a strategy where you start designing for the smallest screen first and then use media queries to adapt the layout for larger screens. This approach ensures your site works well on the most constrained devices.',
          id: 'Desain mobile-first adalah strategi di mana Anda mulai mendesain untuk layar terkecil terlebih dahulu dan kemudian menggunakan media query untuk menyesuaikan tata letak untuk layar yang lebih besar. Pendekatan ini memastikan situs Anda berfungsi dengan baik pada perangkat yang paling terbatas.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Always use min-width for mobile-first media queries. For example, @media (min-width: 768px) targets tablets and larger.',
          id: 'Selalu gunakan min-width untuk media query mobile-first. Misalnya, @media (min-width: 768px) menargetkan tablet dan yang lebih besar.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '/* Base styles (Mobile) */\n.card {\n  background: #f3f4f6;\n  padding: 20px;\n  width: 100%;\n}\n\n/* Desktop styles */\n@media (min-width: 600px) {\n  .card {\n    width: 50%;\n    background: #d1fae5;\n  }\n}',
        previewTemplate: '<div class="card">\n  <h2>Responsive Card</h2>\n  <p>Resize your browser to see the background and width change.</p>\n</div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'In a mobile-first approach, which media query type is most commonly used?', id: 'Dalam pendekatan mobile-first, jenis media query mana yang paling sering digunakan?' },
        options: [
          { en: 'max-width', id: 'max-width' },
          { en: 'min-width', id: 'min-width' },
          { en: 'device-width', id: 'device-width' },
          { en: 'screen-only', id: 'screen-only' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Mobile-first uses min-width to apply styles as the viewport size increases.',
          id: 'Mobile-first menggunakan min-width untuk menerapkan gaya saat ukuran viewport meningkat.'
        }
      }
    ]
  },
  {
    id: 'css-responsive-images',
    topicId: 'css_n25',
    category: 'CSS',
    module: { number: 7, title: { en: 'Responsive Design', id: 'Desain Responsif' } },
    title: { en: 'Responsive Images in CSS', id: 'Gambar Responsif dalam CSS' },
    description: {
      en: 'Ensure your images look great and fit perfectly on any device.',
      id: 'Pastikan gambar Anda terlihat bagus dan pas di perangkat apa pun.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'max-width: 100% prevents images from overflowing their container', id: 'max-width: 100% mencegah gambar meluap dari kontainernya' },
          { en: 'object-fit (cover, contain) controls how images fill their box', id: 'object-fit (cover, contain) mengontrol bagaimana gambar mengisi kotaknya' },
          { en: 'background-size: cover is essential for responsive background images', id: 'background-size: cover sangat penting untuk gambar latar belakang yang responsif' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Images are naturally fixed in size. To make them responsive, we use CSS to ensure they scale down on small screens and maintain their aspect ratio.',
          id: 'Gambar secara alami memiliki ukuran tetap. Untuk membuatnya responsif, kita menggunakan CSS untuk memastikan gambar mengecil di layar kecil dan mempertahankan rasio aspeknya.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Always set max-width: 100% and height: auto on images to make them fluid by default.',
          id: 'Selalu setel max-width: 100% dan height: auto pada gambar untuk membuatnya fluid secara default.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.img-container {\n  width: 300px;\n  height: 200px;\n  border: 2px solid #333;\n  overflow: hidden;\n}\n\nimg {\n  width: 100%;\n  height: 100%;\n  object-fit: cover; /* Change to contain to see the difference */\n}',
        previewTemplate: '<div class="img-container">\n  <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800" alt="Landscape">\n</div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which property ensures an image fills its container without losing its aspect ratio?', id: 'Properti mana yang memastikan gambar mengisi kontainernya tanpa kehilangan rasio aspeknya?' },
        options: [
          { en: 'image-size', id: 'image-size' },
          { en: 'object-fit', id: 'object-fit' },
          { en: 'aspect-ratio', id: 'aspect-ratio' },
          { en: 'img-fill', id: 'img-fill' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'object-fit: cover or contain tells the browser how to scale the image within its dimensions.',
          id: 'object-fit: cover atau contain memberi tahu browser cara menskalakan gambar dalam dimensinya.'
        }
      }
    ]
  },
  {
    id: 'css-gradients',
    topicId: 'css_n26',
    category: 'CSS',
    module: { number: 8, title: { en: 'Visual Styling', id: 'Gaya Visual' } },
    title: { en: 'Gradients', id: 'Gradien' },
    description: {
      en: 'Create smooth color transitions with linear, radial, and conic gradients.',
      id: 'Buat transisi warna yang halus dengan gradien linear, radial, dan conic.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'linear-gradient() transitions colors along a straight line', id: 'linear-gradient() mentransisikan warna di sepanjang garis lurus' },
          { en: 'radial-gradient() radiates from a central point', id: 'radial-gradient() memancar dari titik pusat' },
          { en: 'Color stops define exactly where colors change', id: 'Color stops mendefinisikan dengan tepat di mana warna berubah' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Gradients are special types of images in CSS. They allow you to display smooth transitions between two or more colors. They are defined using the background or background-image property.',
          id: 'Gradien adalah jenis gambar khusus dalam CSS. Mereka memungkinkan Anda menampilkan transisi halus antara dua atau lebih warna. Mereka didefinisikan menggunakan properti background atau background-image.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'You can specify angles for linear gradients, like 45deg or to bottom right.',
          id: 'Anda dapat menentukan sudut untuk gradien linear, seperti 45deg atau to bottom right.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.box-1 {\n  height: 100px;\n  background: linear-gradient(to right, #ff7e5f, #feb47b);\n  margin-bottom: 10px;\n}\n\n.box-2 {\n  height: 100px;\n  background: radial-gradient(circle, #00c6ff, #0072ff);\n}',
        previewTemplate: '<div class="box-1"></div>\n<div class="box-2"></div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which function creates a color transition in a straight line?', id: 'Fungsi mana yang membuat transisi warna dalam garis lurus?' },
        options: [
          { en: 'radial-gradient()', id: 'radial-gradient()' },
          { en: 'conic-gradient()', id: 'conic-gradient()' },
          { en: 'linear-gradient()', id: 'linear-gradient()' },
          { en: 'straight-gradient()', id: 'straight-gradient()' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'linear-gradient() is used for linear transitions of colors.',
          id: 'linear-gradient() digunakan untuk transisi warna linear.'
        }
      }
    ]
  },
  {
    id: 'css-box-shadows',
    topicId: 'css_n27',
    category: 'CSS',
    module: { number: 8, title: { en: 'Visual Styling', id: 'Gaya Visual' } },
    title: { en: 'Box Shadows', id: 'Bayangan Kotak' },
    description: {
      en: 'Add depth and realism to your elements with box shadows.',
      id: 'Tambahkan kedalaman dan realisme ke elemen Anda dengan bayangan kotak.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'box-shadow values: h-offset, v-offset, blur, spread, color', id: 'Nilai box-shadow: h-offset, v-offset, blur, spread, warna' },
          { en: 'The inset keyword creates a shadow inside the element', id: 'Kata kunci inset membuat bayangan di dalam elemen' },
          { en: 'Multiple shadows can be layered using commas', id: 'Beberapa bayangan dapat dilapis menggunakan koma' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Box shadows give your interface a sense of elevation and depth. You can control exactly how far the shadow reaches, how blurry it is, and its color.',
          id: 'Bayangan kotak memberikan antarmuka Anda kesan elevasi dan kedalaman. Anda dapat mengontrol seberapa jauh bayangan menjangkau, seberapa kabur bayangannya, dan warnanya.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Subtle shadows often look better than dark, heavy ones. Try using semi-transparent colors like rgba(0,0,0,0.1).',
          id: 'Bayangan halus sering kali terlihat lebih baik daripada bayangan gelap dan berat. Cobalah menggunakan warna semi-transparan seperti rgba(0,0,0,0.1).'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.card {\n  width: 200px;\n  height: 100px;\n  background: white;\n  margin: 20px;\n  border-radius: 8px;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n\n.inset-box {\n  width: 200px;\n  height: 50px;\n  background: #eee;\n  margin: 20px;\n  box-shadow: inset 2px 2px 5px rgba(0,0,0,0.2);\n}',
        previewTemplate: '<div class="card"></div>\n<div class="inset-box"></div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What keyword is used to make a shadow appear inside an element?', id: 'Kata kunci apa yang digunakan untuk membuat bayangan muncul di dalam elemen?' },
        options: [
          { en: 'internal', id: 'internal' },
          { en: 'inner', id: 'inner' },
          { en: 'inset', id: 'inset' },
          { en: 'inside', id: 'inside' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The inset keyword changes the shadow from an outer shadow to an inner shadow.',
          id: 'Kata kunci inset mengubah bayangan dari bayangan luar menjadi bayangan dalam.'
        }
      }
    ]
  }
];
