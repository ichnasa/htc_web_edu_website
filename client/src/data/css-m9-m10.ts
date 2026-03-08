import type { Lesson } from './lessons';

export const CSS_M9_M10_NEW: Lesson[] = [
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
