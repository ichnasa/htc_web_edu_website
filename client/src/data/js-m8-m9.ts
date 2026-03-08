import type { Lesson } from './lessons';

export const JS_M8_M9_NEW: Lesson[] = [
  {
    id: 'js-click-events',
    topicId: 'js_n26',
    category: 'JavaScript',
    module: { number: 8, title: { en: 'Events', id: 'Event' } },
    title: { en: 'Click Events', id: 'Event Klik' },
    description: {
      en: 'Learn how to handle mouse clicks and user interactions using event listeners.',
      id: 'Pelajari cara menangani klik mouse dan interaksi pengguna menggunakan event listener.'
    },
    blocks: [
      {
        id: 'js-m8-l1-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Event listeners detect user actions', id: 'Event listener mendeteksi tindakan pengguna' },
          { en: 'The event object contains details about the click', id: 'Objek event berisi detail tentang klik' },
          { en: 'Event delegation allows handling events on parent elements', id: 'Delegasi event memungkinkan penanganan event pada elemen induk' }
        ]
      },
      {
        id: 'js-m8-l1-t1',
        type: 'text',
        content: {
          en: 'Click events are the most common way users interact with a website. You can use `addEventListener` to run code when a specific element is clicked.',
          id: 'Event klik adalah cara paling umum pengguna berinteraksi dengan situs web. Anda dapat menggunakan `addEventListener` untuk menjalankan kode saat elemen tertentu diklik.'
        }
      },
      {
        id: 'js-m8-l1-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Use `event.preventDefault()` to stop default behaviors, like a link opening a new page.',
          id: 'Gunakan `event.preventDefault()` untuk menghentikan perilaku default, seperti tautan yang membuka halaman baru.'
        }
      },
      {
        id: 'js-m8-l1-e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <button id="myButton">Click Me!</button>
  <p id="message"></p>

  <script>
    const button = document.getElementById('myButton');
    const message = document.getElementById('message');

    button.addEventListener('click', (event) => {
      console.log('Button clicked!', event.target);
      message.textContent = 'You clicked the button!';
    });
  </script>
</body>
</html>`
      },
      {
        id: 'js-m8-l1-q1',
        type: 'quiz',
        question: {
          en: 'Which method is used to attach an event handler to an element?',
          id: 'Metode mana yang digunakan untuk melampirkan penanganan event ke elemen?'
        },
        options: [
          { en: 'attachEvent()', id: 'attachEvent()' },
          { en: 'addEventListener()', id: 'addEventListener()' },
          { en: 'listen()', id: 'listen()' },
          { en: 'onClick()', id: 'onClick()' }
        ],
        correctAnswer: 1,
        explanation: {
          en: '`addEventListener()` is the standard modern way to listen for events in JavaScript.',
          id: '`addEventListener()` adalah cara standar modern untuk mendengarkan event di JavaScript.'
        }
      }
    ]
  },
  {
    id: 'js-keyboard-events',
    topicId: 'js_n27',
    category: 'JavaScript',
    module: { number: 8, title: { en: 'Events', id: 'Event' } },
    title: { en: 'Keyboard Events', id: 'Event Keyboard' },
    description: {
      en: 'Capture user input from the keyboard to create interactive shortcuts and forms.',
      id: 'Tangkap input pengguna dari keyboard untuk membuat pintasan dan formulir interaktif.'
    },
    blocks: [
      {
        id: 'js-m8-l2-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'keydown fires when a key is pressed', id: 'keydown dipicu saat tombol ditekan' },
          { en: 'keyup fires when a key is released', id: 'keyup dipicu saat tombol dilepaskan' },
          { en: 'event.key gives the character value', id: 'event.key memberikan nilai karakter' }
        ]
      },
      {
        id: 'js-m8-l2-t1',
        type: 'text',
        content: {
          en: 'Keyboard events allow you to respond to user typing. You can detect which key was pressed using the `event.key` or `event.code` properties.',
          id: 'Event keyboard memungkinkan Anda merespons pengetikan pengguna. Anda dapat mendeteksi tombol mana yang ditekan menggunakan properti `event.key` atau `event.code`.'
        }
      },
      {
        id: 'js-m8-l2-c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Modifier keys like Shift, Ctrl, and Alt can be detected via `event.shiftKey`, `event.ctrlKey`, etc.',
          id: 'Tombol pengubah seperti Shift, Ctrl, dan Alt dapat dideteksi melalui `event.shiftKey`, `event.ctrlKey`, dll.'
        }
      },
      {
        id: 'js-m8-l2-e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <input type="text" id="inputBox" placeholder="Type something...">
  <p>Last key pressed: <span id="lastKey">-</span></p>

  <script>
    const input = document.getElementById('inputBox');
    const display = document.getElementById('lastKey');

    input.addEventListener('keydown', (event) => {
      display.textContent = event.key;
      console.log('Key:', event.key, 'Code:', event.code);
    });
  </script>
</body>
</html>`
      },
      {
        id: 'js-m8-l2-q1',
        type: 'quiz',
        question: {
          en: 'Which event fires immediately when a key is pressed down?',
          id: 'Event mana yang dipicu segera setelah tombol ditekan?'
        },
        options: [
          { en: 'keyup', id: 'keyup' },
          { en: 'keyrelease', id: 'keyrelease' },
          { en: 'keydown', id: 'keydown' },
          { en: 'keypress', id: 'keypress' }
        ],
        correctAnswer: 2,
        explanation: {
          en: '`keydown` is triggered the moment a key is pressed, while `keyup` is triggered when it is released.',
          id: '`keydown` dipicu saat tombol ditekan, sedangkan `keyup` dipicu saat tombol dilepaskan.'
        }
      }
    ]
  },
  {
    id: 'js-form-events',
    topicId: 'js_n28',
    category: 'JavaScript',
    module: { number: 8, title: { en: 'Events', id: 'Event' } },
    title: { en: 'Form Events', id: 'Event Formulir' },
    description: {
      en: 'Handle form submissions and input changes to validate and process user data.',
      id: 'Tangani pengiriman formulir dan perubahan input untuk memvalidasi dan memproses data pengguna.'
    },
    blocks: [
      {
        id: 'js-m8-l3-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'submit fires when a form is sent', id: 'submit dipicu saat formulir dikirim' },
          { en: 'input fires on every keystroke', id: 'input dipicu pada setiap ketukan tombol' },
          { en: 'change fires when an element loses focus', id: 'change dipicu saat elemen kehilangan fokus' }
        ]
      },
      {
        id: 'js-m8-l3-t1',
        type: 'text',
        content: {
          en: 'Forms are essential for collecting user data. Using the `submit` event, you can validate data before it is sent to a server.',
          id: 'Formulir sangat penting untuk mengumpulkan data pengguna. Menggunakan event `submit`, Anda dapat memvalidasi data sebelum dikirim ke server.'
        }
      },
      {
        id: 'js-m8-l3-c1',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'Always use `event.preventDefault()` in a submit handler to prevent the page from refreshing.',
          id: 'Selalu gunakan `event.preventDefault()` dalam handler submit untuk mencegah halaman dimuat ulang.'
        }
      },
      {
        id: 'js-m8-l3-e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <form id="myForm">
    <input type="text" name="username" placeholder="Username" required>
    <button type="submit">Submit</button>
  </form>
  <p id="status"></p>

  <script>
    const form = document.getElementById('myForm');
    const status = document.getElementById('status');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      status.textContent = 'Form submitted for: ' + formData.get('username');
      console.log('Submitted:', formData.get('username'));
    });
  </script>
</body>
</html>`
      },
      {
        id: 'js-m8-l3-q1',
        type: 'quiz',
        question: {
          en: 'Which event should you use to capture the moment a user submits a form?',
          id: 'Event mana yang harus Anda gunakan untuk menangkap momen pengguna mengirimkan formulir?'
        },
        options: [
          { en: 'click', id: 'klik' },
          { en: 'submit', id: 'submit' },
          { en: 'send', id: 'kirim' },
          { en: 'change', id: 'ubah' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The `submit` event is specifically designed for form submission handling.',
          id: 'Event `submit` dirancang khusus untuk penanganan pengiriman formulir.'
        }
      }
    ]
  },
  {
    id: 'js-scope',
    topicId: 'js_n29',
    category: 'JavaScript',
    module: { number: 9, title: { en: 'Advanced JavaScript', id: 'JavaScript Lanjutan' } },
    title: { en: 'Scope', id: 'Scope' },
    description: {
      en: 'Understand how JavaScript determines the accessibility of variables and functions.',
      id: 'Pahami bagaimana JavaScript menentukan aksesibilitas variabel dan fungsi.'
    },
    blocks: [
      {
        id: 'js-m9-l1-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Global scope is accessible everywhere', id: 'Global scope dapat diakses di mana saja' },
          { en: 'Block scope is restricted to {}', id: 'Block scope dibatasi pada {}' },
          { en: 'Lexical scope follows nested structures', id: 'Lexical scope mengikuti struktur bersarang' }
        ]
      },
      {
        id: 'js-m9-l1-t1',
        type: 'text',
        content: {
          en: 'Scope defines where variables can be accessed. `var` is function-scoped, while `let` and `const` are block-scoped.',
          id: 'Scope menentukan di mana variabel dapat diakses. `var` memiliki function-scope, sedangkan `let` dan `const` memiliki block-scope.'
        }
      },
      {
        id: 'js-m9-l1-c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Prefer `const` and `let` over `var` to avoid scope-related bugs and hoisting issues.',
          id: 'Lebih suka `const` dan `let` daripada `var` untuk menghindari bug terkait scope dan masalah hoisting.'
        }
      },
      {
        id: 'js-m9-l1-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `const globalVar = 'Global';

function checkScope() {
  const functionVar = 'Function';
  if (true) {
    const blockVar = 'Block';
    console.log(globalVar, functionVar, blockVar);
  }
  // blockVar is not accessible here
}

checkScope();`
      },
      {
        id: 'js-m9-l1-q1',
        type: 'quiz',
        question: {
          en: 'What type of scope do let and const provide?',
          id: 'Jenis scope apa yang disediakan oleh let dan const?'
        },
        options: [
          { en: 'Global scope', id: 'Global scope' },
          { en: 'Function scope', id: 'Function scope' },
          { en: 'Block scope', id: 'Block scope' },
          { en: 'Implicit scope', id: 'Implicit scope' }
        ],
        correctAnswer: 2,
        explanation: {
          en: '`let` and `const` are block-scoped, meaning they only exist within the curly braces `{}` they are defined in.',
          id: '`let` dan `const` memiliki block-scope, artinya mereka hanya ada di dalam kurung kurawal `{}` tempat mereka didefinisikan.'
        }
      }
    ]
  },
  {
    id: 'js-closures',
    topicId: 'js_n30',
    category: 'JavaScript',
    module: { number: 9, title: { en: 'Advanced JavaScript', id: 'JavaScript Lanjutan' } },
    title: { en: 'Closures', id: 'Closure' },
    description: {
      en: 'Discover how functions "remember" their outer scope even after execution.',
      id: 'Temukan bagaimana fungsi "mengingat" scope luarnya bahkan setelah eksekusi.'
    },
    blocks: [
      {
        id: 'js-m9-l2-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Functions bundled with their lexical environment', id: 'Fungsi dibundel dengan lingkungan leksikalnya' },
          { en: 'Enables private state and encapsulation', id: 'Memungkinkan status privat dan enkapsulasi' },
          { en: 'Inner functions retain access to outer variables', id: 'Fungsi dalam mempertahankan akses ke variabel luar' }
        ]
      },
      {
        id: 'js-m9-l2-t1',
        type: 'text',
        content: {
          en: 'A closure is created when an inner function is returned from an outer function, preserving the outer scope.',
          id: 'Closure dibuat ketika fungsi dalam dikembalikan dari fungsi luar, mempertahankan scope luar.'
        }
      },
      {
        id: 'js-m9-l2-c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Closures are frequently used for data privacy and in functional programming patterns.',
          id: 'Closure sering digunakan untuk privasi data dan dalam pola pemrograman fungsional.'
        }
      },
      {
        id: 'js-m9-l2-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2`
      },
      {
        id: 'js-m9-l2-q1',
        type: 'quiz',
        question: {
          en: 'What is a closure in JavaScript?',
          id: 'Apa itu closure di JavaScript?'
        },
        options: [
          { en: 'A way to close the browser', id: 'Cara untuk menutup browser' },
          { en: 'A function that remembers its outer variables', id: 'Sebuah fungsi yang mengingat variabel luarnya' },
          { en: 'A method to stop execution', id: 'Sebuah metode untuk menghentikan eksekusi' },
          { en: 'A type of data loop', id: 'Sebuah jenis perulangan data' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'A closure gives a function access to its outer scope even after the outer function has finished executing.',
          id: 'Closure memberikan fungsi akses ke scope luarnya bahkan setelah fungsi luar selesai dieksekusi.'
        }
      }
    ]
  },
  {
    id: 'js-higher-order',
    topicId: 'js_n31',
    category: 'JavaScript',
    module: { number: 9, title: { en: 'Advanced JavaScript', id: 'JavaScript Lanjutan' } },
    title: { en: 'Higher Order Functions', id: 'Higher Order Function' },
    description: {
      en: 'Learn to use functions that take other functions as arguments or return them.',
      id: 'Pelajari cara menggunakan fungsi yang menerima fungsi lain sebagai argumen atau mengembalikannya.'
    },
    blocks: [
      {
        id: 'js-m9-l3-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Functions are "first-class citizens"', id: 'Fungsi adalah "warga negara kelas satu"' },
          { en: 'Can be passed as arguments', id: 'Dapat dilewatkan sebagai argumen' },
          { en: 'Can be returned from other functions', id: 'Dapat dikembalikan dari fungsi lain' }
        ]
      },
      {
        id: 'js-m9-l3-t1',
        type: 'text',
        content: {
          en: 'Higher order functions allow for powerful abstractions. Common examples include `map`, `filter`, and `reduce`.',
          id: 'Higher order function memungkinkan abstraksi yang kuat. Contoh umum termasuk `map`, `filter`, dan `reduce`.'
        }
      },
      {
        id: 'js-m9-l3-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Use higher-order functions to write cleaner, more reusable code.',
          id: 'Gunakan higher-order function untuk menulis kode yang lebih bersih dan lebih mudah digunakan kembali.'
        }
      },
      {
        id: 'js-m9-l3-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

repeat(3, (index) => {
  console.log('Iteration:', index);
});`
      },
      {
        id: 'js-m9-l3-q1',
        type: 'quiz',
        question: {
          en: 'What defines a higher-order function?',
          id: 'Apa yang mendefinisikan higher-order function?'
        },
        options: [
          { en: 'A function that runs faster', id: 'Fungsi yang berjalan lebih cepat' },
          { en: 'A function that operates on other functions', id: 'Fungsi yang beroperasi pada fungsi lain' },
          { en: 'A function defined at the top of a file', id: 'Fungsi yang didefinisikan di bagian atas file' },
          { en: 'A built-in math function', id: 'Fungsi matematika bawaan' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'A higher-order function either takes a function as an argument or returns a function.',
          id: 'Higher-order function menerima fungsi sebagai argumen atau mengembalikan fungsi.'
        }
      }
    ]
  },
  {
    id: 'js-callbacks',
    topicId: 'js_n32',
    category: 'JavaScript',
    module: { number: 9, title: { en: 'Advanced JavaScript', id: 'JavaScript Lanjutan' } },
    title: { en: 'Callbacks', id: 'Callback' },
    description: {
      en: 'Understand the fundamental pattern for handling asynchronous tasks and events.',
      id: 'Pahami pola dasar untuk menangani tugas dan event asinkron.'
    },
    blocks: [
      {
        id: 'js-m9-l4-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Functions passed to be executed later', id: 'Fungsi dilewatkan untuk dieksekusi nanti' },
          { en: 'Used in asynchronous operations', id: 'Digunakan dalam operasi asinkron' },
          { en: 'Watch out for "Callback Hell"', id: 'Waspadai "Callback Hell"' }
        ]
      },
      {
        id: 'js-m9-l4-t1',
        type: 'text',
        content: {
          en: 'A callback is a function passed as an argument to another function, which is then invoked inside the outer function to complete some action.',
          id: 'Callback adalah fungsi yang dilewatkan sebagai argumen ke fungsi lain, yang kemudian dipanggil di dalam fungsi luar untuk menyelesaikan beberapa tindakan.'
        }
      },
      {
        id: 'js-m9-l4-c1',
        type: 'callout',
        variant: 'mistake',
        content: {
          en: 'Nesting too many callbacks makes code hard to read (Callback Hell). Use Promises or Async/Await to avoid this.',
          id: 'Menyarangkan terlalu banyak callback membuat kode sulit dibaca (Callback Hell). Gunakan Promise atau Async/Await untuk menghindari ini.'
        }
      },
      {
        id: 'js-m9-l4-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `function fetchData(callback) {
  console.log('Fetching data...');
  // Simulating an async task
  setTimeout(() => {
    const data = { id: 1, name: 'Sample' };
    callback(data);
  }, 1000);
}

fetchData((result) => {
  console.log('Received:', result);
});`
      },
      {
        id: 'js-m9-l4-q1',
        type: 'quiz',
        question: {
          en: 'What is the primary risk of using too many nested callbacks?',
          id: 'Apa risiko utama menggunakan terlalu banyak callback yang bersarang?'
        },
        options: [
          { en: 'Memory leak', id: 'Kebocoran memori' },
          { en: 'Callback Hell (Unreadable code)', id: 'Callback Hell (Kode tidak terbaca)' },
          { en: 'Browser crash', id: 'Browser crash' },
          { en: 'Data corruption', id: 'Korupsi data' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Deeply nested callbacks create "Callback Hell," making code difficult to maintain and follow.',
          id: 'Callback yang bersarang dalam menciptakan "Callback Hell", membuat kode sulit dipelihara dan diikuti.'
        }
      }
    ]
  }
];
