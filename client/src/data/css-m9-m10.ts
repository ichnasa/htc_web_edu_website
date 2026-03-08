import type { Lesson } from './lessons';

export const CSS_M9_M10_NEW: Lesson[] = [
  {
    id: 'css-transform',
    topicId: 'css_n28',
    category: 'CSS',
    module: { number: 9, title: { en: 'Animations', id: 'Animasi' } },
    title: { en: 'Transform', id: 'Transformasi' },
    description: {
      en: 'Learn how to move, rotate, scale, and skew elements in 2D and 3D space.',
      id: 'Pelajari cara memindahkan, memutar, memperbesar, dan memiringkan elemen dalam ruang 2D dan 3D.'
    },
    blocks: [
      {
        id: 'kc-transform',
        type: 'key-concepts',
        concepts: [
          { en: 'Translate: Move elements along X, Y, or Z axes', id: 'Translate: Pindahkan elemen di sepanjang sumbu X, Y, atau Z' },
          { en: 'Rotate: Spin elements around an origin point', id: 'Rotate: Putar elemen di sekitar titik asal' },
          { en: 'Scale: Resize elements without affecting layout', id: 'Scale: Ubah ukuran elemen tanpa memengaruhi tata letak' },
          { en: 'Transform-origin: Set the pivot point for transformations', id: 'Transform-origin: Atur titik pivot untuk transformasi' }
        ]
      },
      {
        id: 't-transform-1',
        type: 'text',
        content: {
          en: 'The transform property allows you to visually manipulate elements without changing their actual position in the document flow. This makes it highly performant for animations.',
          id: 'Properti transform memungkinkan Anda memanipulasi elemen secara visual tanpa mengubah posisi sebenarnya dalam alur dokumen. Ini membuatnya sangat efisien untuk animasi.'
        }
      },
      {
        id: 'c-transform-1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Combining transforms is done by listing them: transform: translate(10px) rotate(45deg). Order matters!',
          id: 'Menggabungkan transformasi dilakukan dengan mencantumkannya: transform: translate(10px) rotate(45deg). Urutan sangat berpengaruh!'
        }
      },
      {
        id: 'e-transform',
        type: 'editor',
        language: 'css',
        initialCode: '.box {\n  width: 100px;\n  height: 100px;\n  background: #3b82f6;\n  transition: transform 0.3s;\n}\n\n.box:hover {\n  transform: translate(20px, -10px) rotate(15deg) scale(1.1);\n}',
        previewTemplate: '<div class="box">Hover me!</div>'
      },
      {
        id: 'q-transform',
        type: 'quiz',
        question: { en: 'Which transform function is used to resize an element?', id: 'Fungsi transform mana yang digunakan untuk mengubah ukuran elemen?' },
        options: [
          { en: 'translate()', id: 'translate()' },
          { en: 'rotate()', id: 'rotate()' },
          { en: 'scale()', id: 'scale()' },
          { en: 'skew()', id: 'skew()' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The scale() function increases or decreases the size of an element.',
          id: 'Fungsi scale() menambah atau mengurangi ukuran suatu elemen.'
        }
      }
    ]
  },
  {
    id: 'css-keyframes',
    topicId: 'css_n29',
    category: 'CSS',
    module: { number: 9, title: { en: 'Animations', id: 'Animasi' } },
    title: { en: 'Keyframe Animations', id: 'Animasi Keyframe' },
    description: {
      en: 'Create complex, multi-step animations using @keyframes and animation properties.',
      id: 'Buat animasi multi-langkah yang kompleks menggunakan @keyframes dan properti animasi.'
    },
    blocks: [
      {
        id: 'kc-keyframes',
        type: 'key-concepts',
        concepts: [
          { en: '@keyframes: Define the steps of an animation', id: '@keyframes: Tentukan langkah-langkah animasi' },
          { en: 'animation-name: Connects the element to the @keyframes', id: 'animation-name: Menghubungkan elemen ke @keyframes' },
          { en: 'animation-duration: How long one cycle takes', id: 'animation-duration: Berapa lama satu siklus berlangsung' },
          { en: 'animation-iteration-count: How many times to repeat (infinite, 1, 2...)', id: 'animation-iteration-count: Berapa kali diulang (infinite, 1, 2...)' }
        ]
      },
      {
        id: 't-keyframes-1',
        type: 'text',
        content: {
          en: 'Animations give you more control than transitions. You can define what happens at various percentages of the timeline (0%, 50%, 100%).',
          id: 'Animasi memberi Anda kontrol lebih besar daripada transisi. Anda dapat menentukan apa yang terjadi pada berbagai persentase timeline (0%, 50%, 100%).'
        }
      },
      {
        id: 'c-keyframes-1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'You can use the "from" and "to" keywords as shortcuts for 0% and 100%.',
          id: 'Anda dapat menggunakan kata kunci "from" dan "to" sebagai pintasan untuk 0% dan 100%.'
        }
      },
      {
        id: 'e-keyframes',
        type: 'editor',
        language: 'css',
        initialCode: '@keyframes bounce {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-50px); }\n}\n\n.ball {\n  width: 50px;\n  height: 50px;\n  background: #ef4444;\n  border-radius: 50%;\n  animation: bounce 2s infinite ease-in-out;\n}',
        previewTemplate: '<div class="ball"></div>'
      },
      {
        id: 'q-keyframes',
        type: 'quiz',
        question: { en: 'Which property is used to bind an animation to an element?', id: 'Properti mana yang digunakan untuk mengikat animasi ke elemen?' },
        options: [
          { en: 'animation-duration', id: 'animation-duration' },
          { en: 'animation-name', id: 'animation-name' },
          { en: 'keyframes', id: 'keyframes' },
          { en: 'animation-binding', id: 'animation-binding' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The animation-name property refers to the name defined in the @keyframes rule.',
          id: 'Properti animation-name merujuk pada nama yang didefinisikan dalam aturan @keyframes.'
        }
      }
    ]
  },
  {
    id: 'css-animation-timing',
    topicId: 'css_n30',
    category: 'CSS',
    module: { number: 9, title: { en: 'Animations', id: 'Animasi' } },
    title: { en: 'Animation Timing & Performance', id: 'Timing & Performa Animasi' },
    description: {
      en: 'Fine-tune your animations with timing functions, delays, and performance optimizations.',
      id: 'Sempurnakan animasi Anda dengan fungsi timing, delay, dan optimasi performa.'
    },
    blocks: [
      {
        id: 'kc-timing',
        type: 'key-concepts',
        concepts: [
          { en: 'Timing Functions: ease, linear, cubic-bezier()', id: 'Timing Functions: ease, linear, cubic-bezier()' },
          { en: 'animation-fill-mode: What happens before/after the animation', id: 'animation-fill-mode: Apa yang terjadi sebelum/sesudah animasi' },
          { en: 'will-change: Hint to the browser for optimization', id: 'will-change: Petunjuk bagi browser untuk optimasi' },
          { en: 'animation-delay: Wait time before starting', id: 'animation-delay: Waktu tunggu sebelum memulai' }
        ]
      },
      {
        id: 't-timing-1',
        type: 'text',
        content: {
          en: 'The "feel" of an animation depends heavily on its timing function. Cubic-bezier allows you to create completely custom acceleration curves.',
          id: '"Rasa" dari sebuah animasi sangat bergantung pada fungsi timing-nya. Cubic-bezier memungkinkan Anda membuat kurva akselerasi yang sepenuhnya kustom.'
        }
      },
      {
        id: 'c-timing-1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Use animation-fill-mode: forwards to keep the element at its final animation state instead of jumping back to the start.',
          id: 'Gunakan animation-fill-mode: forwards untuk menjaga elemen tetap pada status animasi akhirnya alih-alih melompat kembali ke awal.'
        }
      },
      {
        id: 'e-timing',
        type: 'editor',
        language: 'css',
        initialCode: '.box {\n  width: 100px;\n  height: 50px;\n  background: #10b981;\n  margin-bottom: 10px;\n  animation: slide 2s forwards;\n}\n\n.ease { animation-timing-function: ease; }\n.linear { animation-timing-function: linear; }\n.custom { animation-timing-function: cubic-bezier(0.68, -0.55, 0.27, 1.55); }\n\n@keyframes slide {\n  from { transform: translateX(0); }\n  to { transform: translateX(200px); }\n}',
        previewTemplate: '<div class="box ease">Ease</div>\n<div class="box linear">Linear</div>\n<div class="box custom">Custom</div>'
      },
      {
        id: 'q-timing',
        type: 'quiz',
        question: { en: 'What does animation-fill-mode: forwards do?', id: 'Apa yang dilakukan animation-fill-mode: forwards?' },
        options: [
          { en: 'Repeats the animation forever', id: 'Mengulang animasi selamanya' },
          { en: 'Starts the animation immediately', id: 'Memulai animasi segera' },
          { en: 'Keeps the element at the last keyframe state', id: 'Menjaga elemen pada status keyframe terakhir' },
          { en: 'Reverses the animation direction', id: 'Membalikkan arah animasi' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'Forwards tells the browser to apply the styles of the last keyframe to the element after the animation finishes.',
          id: 'Forwards memberi tahu browser untuk menerapkan gaya dari keyframe terakhir ke elemen setelah animasi selesai.'
        }
      }
    ]
  },
  {
    id: 'css-variables',
    topicId: 'css_n31',
    category: 'CSS',
    module: { number: 10, title: { en: 'Modern CSS', id: 'CSS Modern' } },
    title: { en: 'CSS Variables', id: 'Variabel CSS' },
    description: {
      en: 'Learn how to use Custom Properties to create maintainable and dynamic styles.',
      id: 'Pelajari cara menggunakan Custom Properties untuk membuat gaya yang mudah dipelihara dan dinamis.'
    },
    blocks: [
      {
        id: 'kc-vars',
        type: 'key-concepts',
        concepts: [
          { en: '--name: Syntax for declaring a variable', id: '--name: Sintaksis untuk mendeklarasikan variabel' },
          { en: 'var(): Function to use a variable', id: 'var(): Fungsi untuk menggunakan variabel' },
          { en: ':root: Global scope for variables', id: ':root: Cakupan global untuk variabel' },
          { en: 'Cascading: Variables inherit through the DOM', id: 'Cascading: Variabel diwariskan melalui DOM' }
        ]
      },
      {
        id: 't-vars-1',
        type: 'text',
        content: {
          en: 'CSS Variables (Custom Properties) allow you to store values and reuse them throughout your stylesheet. They are reactive, meaning changing a variable value will update all elements using it.',
          id: 'Variabel CSS (Custom Properties) memungkinkan Anda menyimpan nilai dan menggunakannya kembali di seluruh stylesheet Anda. Mereka bersifat reaktif, artinya mengubah nilai variabel akan memperbarui semua elemen yang menggunakannya.'
        }
      },
      {
        id: 'c-vars-1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'You can provide a fallback value: var(--my-color, blue) will use blue if --my-color is not defined.',
          id: 'Anda dapat memberikan nilai cadangan: var(--my-color, blue) akan menggunakan biru jika --my-color tidak ditentukan.'
        }
      },
      {
        id: 'e-vars',
        type: 'editor',
        language: 'css',
        initialCode: ':root {\n  --primary-color: #8b5cf6;\n  --box-size: 80px;\n}\n\n.container {\n  --container-bg: #f3f4f6;\n  background: var(--container-bg);\n  padding: 20px;\n}\n\n.box {\n  width: var(--box-size);\n  height: var(--box-size);\n  background: var(--primary-color);\n  margin: 10px;\n}',
        previewTemplate: '<div class="container">\n  <div class="box"></div>\n  <div class="box"></div>\n</div>'
      },
      {
        id: 'q-vars',
        type: 'quiz',
        question: { en: 'How do you declare a CSS variable?', id: 'Bagaimana cara mendeklarasikan variabel CSS?' },
        options: [
          { en: '$primary-color: #000;', id: '$primary-color: #000;' },
          { en: '@primary-color: #000;', id: '@primary-color: #000;' },
          { en: '--primary-color: #000;', id: '--primary-color: #000;' },
          { en: 'var primary-color = #000;', id: 'var primary-color = #000;' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'CSS variables must start with two dashes (--).',
          id: 'Variabel CSS harus dimulai dengan dua tanda hubung (--).'
        }
      }
    ]
  },
  {
    id: 'css-functions',
    topicId: 'css_n32',
    category: 'CSS',
    module: { number: 10, title: { en: 'Modern CSS', id: 'CSS Modern' } },
    title: { en: 'Modern CSS Functions', id: 'Fungsi CSS Modern' },
    description: {
      en: 'Master powerful functions like calc(), clamp(), and min/max for responsive layouts.',
      id: 'Kuasai fungsi canggih seperti calc(), clamp(), dan min/max untuk tata letak responsif.'
    },
    blocks: [
      {
        id: 'kc-funcs',
        type: 'key-concepts',
        concepts: [
          { en: 'calc(): Perform mathematical operations', id: 'calc(): Lakukan operasi matematika' },
          { en: 'min() and max(): Select the smallest or largest value', id: 'min() dan max(): Pilih nilai terkecil atau terbesar' },
          { en: 'clamp(): Bound a value between a min, preferred, and max', id: 'clamp(): Batasi nilai antara minimum, preferensi, dan maksimum' },
          { en: 'Responsive Typography: Using clamp() for font sizes', id: 'Tipografi Responsif: Menggunakan clamp() untuk ukuran font' }
        ]
      },
      {
        id: 't-funcs-1',
        type: 'text',
        content: {
          en: 'Modern CSS functions allow you to write logic directly in your styles. calc() can mix different units (like 100% - 20px), while clamp() is perfect for responsive designs that stay within bounds.',
          id: 'Fungsi CSS modern memungkinkan Anda menulis logika langsung dalam gaya Anda. calc() dapat mencampur unit yang berbeda (seperti 100% - 20px), sementara clamp() sangat cocok untuk desain responsif yang tetap berada dalam batas.'
        }
      },
      {
        id: 'c-funcs-1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'clamp(minimum, preferred, maximum) is like a smart range for your values.',
          id: 'clamp(minimum, preferensi, maksimum) seperti rentang cerdas untuk nilai Anda.'
        }
      },
      {
        id: 'e-funcs',
        type: 'editor',
        language: 'css',
        initialCode: '.container {\n  width: calc(100% - 40px);\n  background: #ddd;\n  padding: 20px;\n}\n\n.responsive-text {\n  font-size: clamp(1rem, 5vw, 2.5rem);\n}\n\n.min-box {\n  width: min(300px, 100%);\n  height: 50px;\n  background: #f87171;\n  margin-top: 10px;\n}',
        previewTemplate: '<div class="container">\n  <h1 class="responsive-text">Fluid Typography</h1>\n  <div class="min-box">Width is min(300px, 100%)</div>\n</div>'
      },
      {
        id: 'q-funcs',
        type: 'quiz',
        question: { en: 'Which function takes three arguments: min, preferred, and max?', id: 'Fungsi mana yang menerima tiga argumen: min, preferred, dan max?' },
        options: [
          { en: 'calc()', id: 'calc()' },
          { en: 'range()', id: 'range()' },
          { en: 'clamp()', id: 'clamp()' },
          { en: 'bound()', id: 'bound()' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'clamp() restricts a value between a lower and upper bound.',
          id: 'clamp() membatasi nilai antara batas bawah dan atas.'
        }
      }
    ]
  }
];
