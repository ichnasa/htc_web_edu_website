import type { Lesson } from './lessons';

export const CSS_M3_NEW: Lesson[] = [
  {
    id: 'css-margin',
    topicId: 'css_n09',
    category: 'CSS',
    module: { number: 3, title: { en: 'Box Model', id: 'Model Kotak' } },
    title: { en: 'Margin', id: 'Margin' },
    description: {
      en: 'Learn how to create space outside of elements using margins, including shorthand and auto positioning.',
      id: 'Pelajari cara membuat ruang di luar elemen menggunakan margin, termasuk singkatan dan pemosisian otomatis.'
    },
    blocks: [
      {
        id: 'margin-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Margin creates space outside the element border', id: 'Margin membuat ruang di luar batas elemen' },
          { en: 'Margin shorthand: top, right, bottom, left', id: 'Singkatan margin: atas, kanan, bawah, kiri' },
          { en: 'margin: auto centers block elements horizontally', id: 'margin: auto menengahkan elemen blok secara horizontal' },
          { en: 'Negative margins can pull elements closer', id: 'Margin negatif dapat menarik elemen lebih dekat' }
        ]
      },
      {
        id: 'margin-t1',
        type: 'text',
        content: {
          en: 'The margin property is used to create space around elements, outside of any defined borders. You can set margins for each side individually (margin-top, margin-right, etc.) or use the shorthand property.',
          id: 'Properti margin digunakan untuk membuat ruang di sekitar elemen, di luar batas yang ditentukan. Anda dapat mengatur margin untuk setiap sisi secara individual (margin-top, margin-right, dll.) atau menggunakan properti singkatan.'
        }
      },
      {
        id: 'margin-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Vertical margins of adjacent elements sometimes collapse into a single margin, a behavior known as margin collapsing.',
          id: 'Margin vertikal dari elemen yang berdekatan terkadang menyatu menjadi satu margin, perilaku yang dikenal sebagai peruntuhan margin (margin collapsing).'
        }
      },
      {
        id: 'margin-e1',
        type: 'editor',
        language: 'css',
        initialCode: '.box {\n  background-color: lightblue;\n  border: 2px solid blue;\n  margin: 20px auto;\n  width: 200px;\n  text-align: center;\n  padding: 10px;\n}',
        previewTemplate: '<div style="background-color: #f0f0f0; padding: 20px; height: 150px;">\n  <div class="box">Centered Box</div>\n</div>'
      },
      {
        id: 'margin-q1',
        type: 'quiz',
        question: { en: 'Which property centers a block element horizontally within its container?', id: 'Properti mana yang menengahkan elemen blok secara horizontal di dalam kontainernya?' },
        options: [
          { en: 'margin: center', id: 'margin: center' },
          { en: 'margin: auto', id: 'margin: auto' },
          { en: 'align: center', id: 'align: center' },
          { en: 'padding: auto', id: 'padding: auto' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Setting margin: auto on a block element with a fixed width will center it horizontally by distributing available space equally to both sides.',
          id: 'Mengatur margin: auto pada elemen blok dengan lebar tetap akan menengahkannya secara horizontal dengan membagi ruang yang tersedia secara merata ke kedua sisi.'
        }
      }
    ]
  },
  {
    id: 'css-padding',
    topicId: 'css_n10',
    category: 'CSS',
    module: { number: 3, title: { en: 'Box Model', id: 'Model Kotak' } },
    title: { en: 'Padding', id: 'Padding' },
    description: {
      en: 'Understand how padding creates internal space within an element, between the content and the border.',
      id: 'Pahami bagaimana padding membuat ruang internal di dalam elemen, antara konten dan batas (border).'
    },
    blocks: [
      {
        id: 'padding-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Padding creates space inside the element, around the content', id: 'Padding membuat ruang di dalam elemen, di sekitar konten' },
          { en: 'Padding is affected by the background color of the element', id: 'Padding dipengaruhi oleh warna latar belakang elemen' },
          { en: 'Shorthand: padding: [top] [right] [bottom] [left]', id: 'Singkatan: padding: [atas] [kanan] [bawah] [kiri]' },
          { en: 'Padding adds to the total width/height in default box-sizing', id: 'Padding menambah total lebar/tinggi dalam box-sizing default' }
        ]
      },
      {
        id: 'padding-t1',
        type: 'text',
        content: {
          en: 'Padding is the space between the element\'s content and its border. Unlike margins, padding is inside the element and inherits the element\'s background color.',
          id: 'Padding adalah ruang antara konten elemen dan batasnya. Berbeda dengan margin, padding berada di dalam elemen dan mewarisi warna latar belakang elemen.'
        }
      },
      {
        id: 'padding-c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Padding cannot have negative values, unlike margins.',
          id: 'Padding tidak dapat memiliki nilai negatif, tidak seperti margin.'
        }
      },
      {
        id: 'padding-e1',
        type: 'editor',
        language: 'css',
        initialCode: '.padded-box {\n  background-color: lightgreen;\n  border: 2px solid green;\n  padding: 40px;\n  display: inline-block;\n}',
        previewTemplate: '<div class="padded-box">Content with 40px padding</div>'
      },
      {
        id: 'padding-q1',
        type: 'quiz',
        question: { en: 'Where is padding located in the CSS Box Model?', id: 'Di mana letak padding dalam Model Kotak CSS?' },
        options: [
          { en: 'Outside the border', id: 'Di luar border' },
          { en: 'Between the content and the border', id: 'Antara konten dan border' },
          { en: 'Outside the margin', id: 'Di luar margin' },
          { en: 'Inside the content', id: 'Di dalam konten' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Padding is the space inside the element, situated between the actual content and the element\'s border.',
          id: 'Padding adalah ruang di dalam elemen, terletak di antara konten aktual dan batas (border) elemen.'
        }
      }
    ]
  },
  {
    id: 'css-borders',
    topicId: 'css_n11',
    category: 'CSS',
    module: { number: 3, title: { en: 'Box Model', id: 'Model Kotak' } },
    title: { en: 'Borders & Border Radius', id: 'Batas & Radius Batas' },
    description: {
      en: 'Learn how to style element boundaries and create rounded corners using border properties.',
      id: 'Pelajari cara menata batas elemen dan membuat sudut membulat menggunakan properti border.'
    },
    blocks: [
      {
        id: 'borders-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Border shorthand: width, style, and color', id: 'Singkatan border: lebar, gaya, dan warna' },
          { en: 'Border styles: solid, dashed, dotted, double, etc.', id: 'Gaya border: solid, dashed, dotted, double, dll.' },
          { en: 'border-radius creates rounded corners', id: 'border-radius membuat sudut membulat' },
          { en: 'border-radius: 50% creates a circle (if width equals height)', id: 'border-radius: 50% membuat lingkaran (jika lebar sama dengan tinggi)' }
        ]
      },
      {
        id: 'borders-t1',
        type: 'text',
        content: {
          en: 'The border properties allow you to specify the style, width, and color of an element\'s border. Additionally, border-radius can be used to round the corners of the box.',
          id: 'Properti border memungkinkan Anda menentukan gaya, lebar, dan warna batas elemen. Selain itu, border-radius dapat digunakan untuk membulatkan sudut kotak.'
        }
      },
      {
        id: 'borders-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Use border: none; or border: 0; to remove default borders from elements like buttons or inputs.',
          id: 'Gunakan border: none; atau border: 0; untuk menghapus border default dari elemen seperti tombol atau input.'
        }
      },
      {
        id: 'borders-e1',
        type: 'editor',
        language: 'css',
        initialCode: '.rounded-border {\n  border: 4px dashed coral;\n  border-radius: 15px;\n  padding: 20px;\n  width: 150px;\n  height: 100px;\n}',
        previewTemplate: '<div class="rounded-border">Rounded & Dashed</div>'
      },
      {
        id: 'borders-q1',
        type: 'quiz',
        question: { en: 'Which property is used to create rounded corners?', id: 'Properti mana yang digunakan untuk membuat sudut membulat?' },
        options: [
          { en: 'border-style', id: 'border-style' },
          { en: 'corner-radius', id: 'corner-radius' },
          { en: 'border-round', id: 'border-round' },
          { en: 'border-radius', id: 'border-radius' }
        ],
        correctAnswer: 3,
        explanation: {
          en: 'The border-radius property defines the radius of the element\'s corners, allowing for rounded effects.',
          id: 'Properti border-radius mendefinisikan radius dari sudut elemen, memungkinkan efek membulat.'
        }
      }
    ]
  },
  {
    id: 'css-width-height',
    topicId: 'css_n12',
    category: 'CSS',
    module: { number: 3, title: { en: 'Box Model', id: 'Model Kotak' } },
    title: { en: 'Width & Height', id: 'Lebar & Tinggi' },
    description: {
      en: 'Control the dimensions of elements using width, height, and their min/max variants.',
      id: 'Kontrol dimensi elemen menggunakan lebar, tinggi, dan varian min/max-nya.'
    },
    blocks: [
      {
        id: 'wh-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Width and height set the dimensions of the content area', id: 'Lebar dan tinggi mengatur dimensi area konten' },
          { en: 'min-width and max-width provide flexible constraints', id: 'min-width dan max-width memberikan batasan yang fleksibel' },
          { en: 'Percentage units (%) make elements relative to their parent', id: 'Satuan persentase (%) membuat elemen relatif terhadap induknya' },
          { en: 'overflow property handles content that exceeds dimensions', id: 'Properti overflow menangani konten yang melebihi dimensi' }
        ]
      },
      {
        id: 'wh-t1',
        type: 'text',
        content: {
          en: 'Width and height properties are used to set the size of elements. While fixed units like pixels are common, using relative units or min/max constraints is essential for responsive design.',
          id: 'Properti lebar (width) dan tinggi (height) digunakan untuk mengatur ukuran elemen. Meskipun satuan tetap seperti piksel umum digunakan, menggunakan satuan relatif atau batasan min/max sangat penting untuk desain responsif.'
        }
      },
      {
        id: 'wh-c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Using max-width: 100% on images ensures they never grow larger than their container, preventing layout breakage.',
          id: 'Menggunakan max-width: 100% pada gambar memastikan gambar tidak pernah tumbuh lebih besar dari kontainernya, mencegah kerusakan tata letak.'
        }
      },
      {
        id: 'wh-e1',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  width: 100%;\n  max-width: 400px;\n  height: 200px;\n  background-color: lightsalmon;\n  overflow: auto;\n  padding: 10px;\n}',
        previewTemplate: '<div class="container">\n  This container has a max-width. Try resizing your browser or notice how it stays within 400px even on wide screens. If the content were very long, a scrollbar would appear due to overflow: auto.\n</div>'
      },
      {
        id: 'wh-q1',
        type: 'quiz',
        question: { en: 'Which property prevents an element from becoming wider than a specific value while allowing it to be smaller?', id: 'Properti mana yang mencegah elemen menjadi lebih lebar dari nilai tertentu sambil tetap memungkinkannya menjadi lebih kecil?' },
        options: [
          { en: 'width', id: 'width' },
          { en: 'min-width', id: 'min-width' },
          { en: 'max-width', id: 'max-width' },
          { en: 'fixed-width', id: 'fixed-width' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'max-width sets the upper limit for an element\'s width. It will be as wide as its content or parent allows, but never exceed the max-width value.',
          id: 'max-width menetapkan batas atas untuk lebar elemen. Elemen akan selebar yang dimungkinkan oleh konten atau induknya, tetapi tidak akan pernah melebihi nilai max-width.'
        }
      }
    ]
  },
  {
    id: 'css-box-sizing',
    topicId: 'css_n13',
    category: 'CSS',
    module: { number: 3, title: { en: 'Box Model', id: 'Model Kotak' } },
    title: { en: 'Box Sizing', id: 'Ukuran Kotak' },
    description: {
      en: 'Learn how to control how the total width and height of an element is calculated.',
      id: 'Pelajari cara mengontrol bagaimana total lebar dan tinggi elemen dihitung.'
    },
    blocks: [
      {
        id: 'bs-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'content-box (default): padding and border add to the size', id: 'content-box (default): padding dan border menambah ukuran' },
          { en: 'border-box: padding and border are included in the size', id: 'border-box: padding dan border sudah termasuk dalam ukuran' },
          { en: 'border-box makes layout calculations much easier', id: 'border-box membuat perhitungan tata letak jauh lebih mudah' },
          { en: 'Universal selector reset is a common practice', id: 'Reset pemilih universal adalah praktik umum' }
        ]
      },
      {
        id: 'bs-t1',
        type: 'text',
        content: {
          en: 'By default, the width and height of an element are applied only to the content area. Adding padding or borders makes the element larger than intended. The box-sizing property changes this behavior.',
          id: 'Secara default, lebar dan tinggi elemen hanya diterapkan pada area konten. Menambahkan padding atau border membuat elemen lebih besar dari yang dimaksudkan. Properti box-sizing mengubah perilaku ini.'
        }
      },
      {
        id: 'bs-c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Most modern developers set box-sizing: border-box globally to avoid layout headaches.',
          id: 'Kebanyakan pengembang modern menyetel box-sizing: border-box secara global untuk menghindari masalah tata letak.'
        }
      },
      {
        id: 'bs-e1',
        type: 'editor',
        language: 'css',
        initialCode: '/* Try switching between content-box and border-box */\n.box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 30px;\n  border: 10px solid black;\n  background-color: lightblue;\n}',
        previewTemplate: '<div class="box">Total width is 200px including padding and border.</div>'
      },
      {
        id: 'bs-q1',
        type: 'quiz',
        question: { en: 'If an element has width: 100px, padding: 20px, and box-sizing: border-box, what is its total visible width?', id: 'Jika elemen memiliki width: 100px, padding: 20px, dan box-sizing: border-box, berapakah total lebar yang terlihat?' },
        options: [
          { en: '100px', id: '100px' },
          { en: '120px', id: '120px' },
          { en: '140px', id: '140px' },
          { en: '80px', id: '80px' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'With border-box, the specified width (100px) includes the padding and border. The content area shrinks to accommodate them.',
          id: 'Dengan border-box, lebar yang ditentukan (100px) sudah termasuk padding dan border. Area konten menyusut untuk menampungnya.'
        }
      }
    ]
  }
];
