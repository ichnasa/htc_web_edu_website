import type { Lesson } from './lessons';

export const JS_M1_NEW: Lesson[] = [
  {
    id: 'js-what-is-js',
    topicId: 'js_n01',
    category: 'JavaScript',
    module: { number: 1, title: { en: 'JavaScript Basics', id: 'Dasar JavaScript' } },
    title: { en: 'What is JavaScript?', id: 'Apa itu JavaScript?' },
    description: {
      en: 'Learn about the role of JavaScript in web development and where it runs.',
      id: 'Pelajari tentang peran JavaScript dalam pengembangan web dan di mana ia berjalan.'
    },
    blocks: [
      {
        id: 'js-what-is-js-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'JavaScript is a dynamic, interpreted programming language.', id: 'JavaScript adalah bahasa pemrograman yang dinamis dan diinterpretasikan.' },
          { en: 'It adds interactivity to web pages.', id: 'Ia menambahkan interaktivitas ke halaman web.' },
          { en: 'It can run in browsers and on servers (Node.js).', id: 'Ia dapat berjalan di browser dan di server (Node.js).' },
          { en: 'JavaScript is essential for modern web development.', id: 'JavaScript sangat penting untuk pengembangan web modern.' }
        ]
      },
      {
        id: 'js-what-is-js-t1',
        type: 'text',
        content: {
          en: 'JavaScript is the "behavior" layer of the web. While HTML provides structure and CSS provides style, JavaScript allows you to create interactive maps, animated graphics, and much more.',
          id: 'JavaScript adalah lapisan "perilaku" dari web. Sementara HTML menyediakan struktur dan CSS menyediakan gaya, JavaScript memungkinkan Anda membuat peta interaktif, grafik animasi, dan banyak lagi.'
        }
      },
      {
        id: 'js-what-is-js-c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'JavaScript was originally designed for browsers, but now it can be used almost anywhere, including servers and mobile apps.',
          id: 'JavaScript awalnya dirancang untuk browser, tetapi sekarang dapat digunakan hampir di mana saja, termasuk server dan aplikasi seluler.'
        }
      } as any,
      {
        id: 'js-what-is-js-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: "console.log('Hello, JavaScript!');\nconsole.log('JavaScript is dynamic: ' + (typeof 42));"
      },
      {
        id: 'js-what-is-js-q1',
        type: 'quiz',
        question: { en: 'What is the primary role of JavaScript on the web?', id: 'Apa peran utama JavaScript di web?' },
        options: [
          { en: 'Defining the structure of the page', id: 'Mendefinisikan struktur halaman' },
          { en: 'Adding style and layout', id: 'Menambahkan gaya dan tata letak' },
          { en: 'Adding interactivity and behavior', id: 'Menambahkan interaktivitas dan perilaku' },
          { en: 'Managing database connections only', id: 'Hanya mengelola koneksi database' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'JavaScript is used to make web pages interactive and dynamic.',
          id: 'JavaScript digunakan untuk membuat halaman web menjadi interaktif dan dinamis.'
        }
      }
    ]
  },
  {
    id: 'js-running-js',
    topicId: 'js_n02',
    category: 'JavaScript',
    module: { number: 1, title: { en: 'JavaScript Basics', id: 'Dasar JavaScript' } },
    title: { en: 'Running JavaScript', id: 'Menjalankan JavaScript' },
    description: {
      en: 'Understand how to include and run JavaScript in your web projects.',
      id: 'Pahami cara menyertakan dan menjalankan JavaScript dalam proyek web Anda.'
    },
    blocks: [
      {
        id: 'js-running-js-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Use the <script> tag to include JS in HTML.', id: 'Gunakan tag <script> untuk menyertakan JS dalam HTML.' },
          { en: 'Browser DevTools Console is great for testing.', id: 'Konsol DevTools Browser sangat bagus untuk pengujian.' },
          { en: 'The defer and async attributes control how scripts load.', id: 'Atribut defer dan async mengontrol cara skrip dimuat.' }
        ]
      },
      {
        id: 'js-running-js-t1',
        type: 'text',
        content: {
          en: 'You can run JavaScript directly in your browser using the Developer Tools Console. In real projects, you usually link an external .js file or write code inside a <script> tag.',
          id: 'Anda dapat menjalankan JavaScript secara langsung di browser Anda menggunakan Konsol Alat Pengembang. Dalam proyek nyata, Anda biasanya menautkan file .js eksternal atau menulis kode di dalam tag <script>.'
        }
      },
      {
        id: 'js-running-js-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Use the "defer" attribute on your script tags to ensure they load after the HTML is parsed without blocking the page.',
          id: 'Gunakan atribut "defer" pada tag skrip Anda untuk memastikan skrip dimuat setelah HTML diparsing tanpa memblokir halaman.'
        }
      },
      {
        id: 'js-running-js-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: "// Try typing this in your browser's console!\nconsole.log('The script is running!');\nalert('Hello from the script!');"
      },
      {
        id: 'js-running-js-q1',
        type: 'quiz',
        question: { en: 'Which tag is used to include JavaScript in an HTML file?', id: 'Tag mana yang digunakan untuk menyertakan JavaScript dalam file HTML?' },
        options: [
          { en: '<javascript>', id: '<javascript>' },
          { en: '<js>', id: '<js>' },
          { en: '<script>', id: '<script>' },
          { en: '<code>', id: '<code>' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The <script> tag is the standard way to embed or link JavaScript.',
          id: 'Tag <script> adalah cara standar untuk menyematkan atau menautkan JavaScript.'
        }
      }
    ]
  },
  {
    id: 'js-data-types',
    topicId: 'js_n03',
    category: 'JavaScript',
    module: { number: 1, title: { en: 'JavaScript Basics', id: 'Dasar JavaScript' } },
    title: { en: 'Data Types', id: 'Tipe Data' },
    description: {
      en: 'Learn about the different types of data you can work with in JavaScript.',
      id: 'Pelajari tentang berbagai tipe data yang dapat Anda kerjakan di JavaScript.'
    },
    blocks: [
      {
        id: 'js-data-types-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Strings are for text.', id: 'String untuk teks.' },
          { en: 'Numbers represent both integers and decimals.', id: 'Number mewakili bilangan bulat dan desimal.' },
          { en: 'Booleans represent true or false.', id: 'Boolean mewakili benar atau salah.' },
          { en: 'null and undefined represent missing values.', id: 'null dan undefined mewakili nilai yang hilang.' }
        ]
      },
      {
        id: 'js-data-types-t1',
        type: 'text',
        content: {
          en: 'JavaScript has several primitive data types. You can use the "typeof" operator to check the type of any value.',
          id: 'JavaScript memiliki beberapa tipe data primitif. Anda dapat menggunakan operator "typeof" untuk memeriksa tipe dari nilai apa pun.'
        }
      },
      {
        id: 'js-data-types-c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'In JavaScript, numbers are always 64-bit floats, so there is no separate integer type for most use cases.',
          id: 'Di JavaScript, angka selalu berupa float 64-bit, jadi tidak ada tipe integer terpisah untuk sebagian besar kasus penggunaan.'
        }
      },
      {
        id: 'js-data-types-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: "console.log(typeof 'Hello'); // string\nconsole.log(typeof 123);   // number\nconsole.log(typeof true);  // boolean\nconsole.log(typeof null);  // object (historical quirk!)"
      },
      {
        id: 'js-data-types-q1',
        type: 'quiz',
        question: { en: 'Which operator is used to find the type of a value?', id: 'Operator mana yang digunakan untuk menemukan tipe dari suatu nilai?' },
        options: [
          { en: 'typeOf', id: 'typeOf' },
          { en: 'getType', id: 'getType' },
          { en: 'typeof', id: 'typeof' },
          { en: 'kindof', id: 'kindof' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The "typeof" operator returns a string indicating the type of the operand.',
          id: 'Operator "typeof" mengembalikan string yang menunjukkan tipe dari operand.'
        }
      }
    ]
  },
  {
    id: 'js-operators',
    topicId: 'js_n04',
    category: 'JavaScript',
    module: { number: 1, title: { en: 'JavaScript Basics', id: 'Dasar JavaScript' } },
    title: { en: 'Operators', id: 'Operator' },
    description: {
      en: 'Perform calculations and comparisons using JavaScript operators.',
      id: 'Lakukan perhitungan dan perbandingan menggunakan operator JavaScript.'
    },
    blocks: [
      {
        id: 'js-operators-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Arithmetic operators: +, -, *, /.', id: 'Operator aritmatika: +, -, *, /.' },
          { en: 'Assignment operator: =.', id: 'Operator penugasan: =.' },
          { en: 'Comparison operators: ===, !==, <, >.', id: 'Operator perbandingan: ===, !==, <, >.' },
          { en: 'String concatenation with +.', id: 'Penggabungan string dengan +.' }
        ]
      },
      {
        id: 'js-operators-t1',
        type: 'text',
        content: {
          en: 'Operators are used to manipulate values. You can add numbers, join strings, or compare values to make decisions in your code.',
          id: 'Operator digunakan untuk memanipulasi nilai. Anda dapat menjumlahkan angka, menggabungkan string, atau membandingkan nilai untuk membuat keputusan dalam kode Anda.'
        }
      },
      {
        id: 'js-operators-c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Always use the strict equality operator (===) instead of the loose equality operator (==) to avoid unexpected type coercion.',
          id: 'Selalu gunakan operator kesetaraan ketat (===) alih-alih operator kesetaraan longgar (==) untuk menghindari paksaan tipe yang tidak terduga.'
        }
      },
      {
        id: 'js-operators-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: "let sum = 10 + 5;\nlet greeting = 'Hello ' + 'World';\nconsole.log('Sum:', sum);\nconsole.log('Greeting:', greeting);\nconsole.log('Is 10 equal to 10?', 10 === 10);"
      },
      {
        id: 'js-operators-q1',
        type: 'quiz',
        question: { en: 'Which operator is used for strict equality?', id: 'Operator mana yang digunakan untuk kesetaraan ketat?' },
        options: [
          { en: '=', id: '=' },
          { en: '==', id: '==' },
          { en: '===', id: '===' },
          { en: '!=', id: '!=' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The === operator checks for both value and type equality.',
          id: 'Operator === memeriksa kesetaraan nilai dan tipe.'
        }
      }
    ]
  }
];
