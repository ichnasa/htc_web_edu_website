import type { Lesson } from './lessons';

export const JS_M6_M7_NEW: Lesson[] = [
  {
    id: 'js-creating-objects',
    topicId: 'js_n18',
    category: 'JavaScript',
    module: { number: 6, title: { en: 'Objects', id: 'Objek' } },
    title: { en: 'Creating Objects', id: 'Membuat Objek' },
    description: {
      en: 'Learn how to group related data and functionality using JavaScript objects.',
      id: 'Pelajari cara mengelompokkan data dan fungsionalitas terkait menggunakan objek JavaScript.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Objects use curly braces {} to store key-value pairs', id: 'Objek menggunakan kurung kurawal {} untuk menyimpan pasangan kunci-nilai' },
          { en: 'Keys are properties that describe the data', id: 'Kunci adalah properti yang mendeskripsikan data' },
          { en: 'Access data using dot notation (obj.key) or bracket notation (obj["key"])', id: 'Akses data menggunakan notasi titik (obj.key) atau notasi kurung (obj["key"])' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'In JavaScript, objects are used to represent real-world entities like a "User", "Product", or "Car". They allow you to store multiple values together as a single unit.',
          id: 'Dalam JavaScript, objek digunakan untuk merepresentasikan entitas dunia nyata seperti "User", "Produk", atau "Mobil". Mereka memungkinkan Anda menyimpan banyak nilai bersama sebagai satu unit.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Property names (keys) are usually strings, but you don\'t need quotes around them unless they contain spaces or special characters.',
          id: 'Nama properti (kunci) biasanya berupa string, tetapi Anda tidak memerlukan tanda kutip di sekitarnya kecuali jika mengandung spasi atau karakter khusus.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `// Creating an object literal
const user = {
  name: "Alice",
  age: 25,
  "favorite color": "blue"
};

console.log("Name:", user.name); // Dot notation
console.log("Age:", user["age"]); // Bracket notation
console.log("Color:", user["favorite color"]); // Required for spaces`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'How do you access a property named "email" in an object called "student"?', id: 'Bagaimana cara mengakses properti bernama "email" dalam objek yang disebut "student"?' },
        options: [
          { en: 'student->email', id: 'student->email' },
          { en: 'student.email', id: 'student.email' },
          { en: 'student(email)', id: 'student(email)' },
          { en: 'getEmail(student)', id: 'getEmail(student)' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Dot notation (object.property) is the standard way to access object properties.',
          id: 'Notasi titik (object.property) adalah cara standar untuk mengakses properti objek.'
        }
      }
    ]
  },
  {
    id: 'js-object-methods',
    topicId: 'js_n19',
    category: 'JavaScript',
    module: { number: 6, title: { en: 'Objects', id: 'Objek' } },
    title: { en: 'Object Methods & this', id: 'Metode Objek & this' },
    description: {
      en: 'Learn how to add behavior to objects and use the "this" keyword.',
      id: 'Pelajari cara menambahkan perilaku ke objek dan menggunakan kata kunci "this".'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Methods are functions stored as object properties', id: 'Metode adalah fungsi yang disimpan sebagai properti objek' },
          { en: 'The "this" keyword refers to the current object', id: 'Kata kunci "this" merujuk pada objek saat ini' },
          { en: 'Object.keys(), .values(), and .entries() help iterate over objects', id: 'Object.keys(), .values(), dan .entries() membantu mengiterasi objek' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Objects can hold more than just static data; they can also have methods. A method is simply a property that contains a function.',
          id: 'Objek dapat menyimpan lebih dari sekadar data statis; mereka juga dapat memiliki metode. Metode hanyalah properti yang berisi fungsi.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Inside a method, the "this" keyword allows you to access other properties of the same object.',
          id: 'Di dalam sebuah metode, kata kunci "this" memungkinkan Anda untuk mengakses properti lain dari objek yang sama.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `const calculator = {
  owner: "Alice",
  greet() {
    console.log("Hello, I am " + this.owner + "'s calculator");
  },
  add(a, b) {
    return a + b;
  }
};

calculator.greet();
console.log("Result:", calculator.add(5, 3));

// Built-in Object methods
console.log("Keys:", Object.keys(calculator));
console.log("Values:", Object.values(calculator));`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What does the "this" keyword typically refer to inside an object method?', id: 'Apa yang biasanya dirujuk oleh kata kunci "this" di dalam metode objek?' },
        options: [
          { en: 'The global window object', id: 'Objek window global' },
          { en: 'The function itself', id: 'Fungsi itu sendiri' },
          { en: 'The object that the method belongs to', id: 'Objek tempat metode tersebut berada' },
          { en: 'The previous variable defined', id: 'Variabel sebelumnya yang didefinisikan' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'In a standard object method, "this" refers to the object instance the method was called on.',
          id: 'Dalam metode objek standar, "this" merujuk pada instance objek tempat metode tersebut dipanggil.'
        }
      }
    ]
  },
  {
    id: 'js-nested-objects',
    topicId: 'js_n20',
    category: 'JavaScript',
    module: { number: 6, title: { en: 'Objects', id: 'Objek' } },
    title: { en: 'Nested Objects & Optional Chaining', id: 'Objek Bersarang & Optional Chaining' },
    description: {
      en: 'Work with complex data structures safely using modern JavaScript syntax.',
      id: 'Bekerja dengan struktur data yang kompleks secara aman menggunakan sintaks JavaScript modern.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Objects can contain other objects and arrays', id: 'Objek dapat berisi objek dan array lainnya' },
          { en: 'Optional chaining (?.) prevents errors when accessing missing properties', id: 'Optional chaining (?.) mencegah kesalahan saat mengakses properti yang hilang' },
          { en: 'Nullish coalescing (??) provides fallback values', id: 'Nullish coalescing (??) menyediakan nilai cadangan' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Real-world data is often hierarchical. A user object might have an address object inside it. Accessing deep properties can be dangerous if a middle property is missing.',
          id: 'Data dunia nyata seringkali bersifat hierarkis. Objek pengguna mungkin memiliki objek alamat di dalamnya. Mengakses properti yang dalam bisa berbahaya jika properti di tengahnya hilang.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Always use optional chaining (?.) when you are unsure if a parent property exists, especially when working with API data.',
          id: 'Selalu gunakan optional chaining (?.) ketika Anda tidak yakin apakah properti induk ada, terutama saat bekerja dengan data API.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `const user = {
  id: 1,
  profile: {
    username: "coder123",
    // address is missing
  }
};

// Without optional chaining, this might crash
// console.log(user.profile.address.city); 

// With optional chaining: returns undefined instead of crashing
const city = user.profile?.address?.city;
console.log("City:", city);

// With nullish coalescing: provide a default value
const displayCity = city ?? "Unknown City";
console.log("Display:", displayCity);`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What will "obj?.prop" return if "obj" is null?', id: 'Apa yang akan dikembalikan oleh "obj?.prop" jika "obj" bernilai null?' },
        options: [
          { en: 'null', id: 'null' },
          { en: 'undefined', id: 'undefined' },
          { en: 'An empty string', id: 'String kosong' },
          { en: 'It will throw an error', id: 'Akan menyebabkan kesalahan' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Optional chaining (?.) returns undefined immediately if the reference is nullish (null or undefined) instead of throwing an error.',
          id: 'Optional chaining (?.) segera mengembalikan undefined jika referensinya nullish (null atau undefined) alih-alih menyebabkan kesalahan.'
        }
      }
    ]
  },
  {
    id: 'js-object-spread',
    topicId: 'js_n21',
    category: 'JavaScript',
    module: { number: 6, title: { en: 'Objects', id: 'Objek' } },
    title: { en: 'Spread & Destructuring Objects', id: 'Spread & Destrukturisasi Objek' },
    description: {
      en: 'Master modern ways to copy, merge, and extract data from objects.',
      id: 'Kuasai cara modern untuk menyalin, menggabungkan, dan mengekstrak data dari objek.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Spread operator (...) copies properties into a new object', id: 'Operator spread (...) menyalin properti ke dalam objek baru' },
          { en: 'Destructuring extracts properties into separate variables', id: 'Destrukturisasi mengekstrak properti ke dalam variabel terpisah' },
          { en: 'Merging objects combines multiple data sources', id: 'Menggabungkan objek mengombinasikan beberapa sumber data' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'JavaScript provides powerful syntax for manipulating objects. The spread operator (...) allows for easy shallow copying and merging, while destructuring makes it easy to grab specific values.',
          id: 'JavaScript menyediakan sintaks yang kuat untuk memanipulasi objek. Operator spread (...) memungkinkan penyalinan dan penggabungan dangkal dengan mudah, sementara destrukturisasi memudahkan pengambilan nilai tertentu.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'Remember that the spread operator performs a shallow copy. If an object contains other objects, those nested objects are still shared references.',
          id: 'Ingatlah bahwa operator spread melakukan penyalinan dangkal. Jika sebuah objek berisi objek lain, objek bersarang tersebut tetap merupakan referensi yang dibagikan.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `const baseSettings = { theme: "dark", notifications: true };
const userSettings = { notifications: false, fontSize: 16 };

// Merging objects (last one wins for duplicates)
const finalConfig = { ...baseSettings, ...userSettings };
console.log("Final Config:", finalConfig);

// Destructuring
const { theme, fontSize } = finalConfig;
console.log("Theme:", theme);
console.log("Font Size:", fontSize);`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which operator is used to merge properties of two objects into a new one?', id: 'Operator mana yang digunakan untuk menggabungkan properti dari dua objek ke dalam objek baru?' },
        options: [
          { en: '...', id: '...' },
          { en: '&&', id: '&&' },
          { en: '||', id: '||' },
          { en: '===', id: '===' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'The spread operator (...) spreads the properties of an existing object into a new object.',
          id: 'Operator spread (...) menyebarkan properti dari objek yang ada ke dalam objek baru.'
        }
      }
    ]
  },
  {
    id: 'js-selecting-elements',
    topicId: 'js_n22',
    category: 'JavaScript',
    module: { number: 7, title: { en: 'DOM Manipulation', id: 'Manipulasi DOM' } },
    title: { en: 'Selecting Elements', id: 'Memilih Elemen' },
    description: {
      en: 'Learn how to find and target HTML elements using JavaScript.',
      id: 'Pelajari cara mencari dan menargetkan elemen HTML menggunakan JavaScript.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'The DOM (Document Object Model) is a tree of objects representing the HTML', id: 'DOM (Document Object Model) adalah pohon objek yang mewakili HTML' },
          { en: 'querySelector is the most flexible way to find elements', id: 'querySelector adalah cara paling fleksibel untuk menemukan elemen' },
          { en: 'querySelectorAll returns a NodeList of all matching elements', id: 'querySelectorAll mengembalikan NodeList dari semua elemen yang cocok' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Before you can change a webpage, you must first "select" the elements you want to modify. JavaScript provides several methods to find elements by their ID, class, or tag name.',
          id: 'Sebelum Anda dapat mengubah halaman web, Anda harus terlebih dahulu "memilih" elemen yang ingin Anda modifikasi. JavaScript menyediakan beberapa metode untuk menemukan elemen berdasarkan ID, kelas, atau nama tag-nya.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'querySelector uses CSS selector syntax, which means you can use "#id", ".class", or even "div > p".',
          id: 'querySelector menggunakan sintaks pemilih CSS, yang berarti Anda dapat menggunakan "#id", ".class", atau bahkan "div > p".'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <h1 id="main-title">Hello DOM</h1>
  <p class="description">Paragraph 1</p>
  <p class="description">Paragraph 2</p>

  <script>
    // Select by ID
    const title = document.getElementById('main-title');
    console.log("Title text:", title.textContent);

    // Select by CSS selector
    const firstPara = document.querySelector('.description');
    console.log("First para:", firstPara.textContent);

    // Select all matching elements
    const allParas = document.querySelectorAll('.description');
    console.log("Number of paragraphs:", allParas.length);
  </script>
</body>
</html>`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which method returns the FIRST element that matches a specific CSS selector?', id: 'Metode mana yang mengembalikan elemen PERTAMA yang cocok dengan pemilih CSS tertentu?' },
        options: [
          { en: 'document.querySelectorAll()', id: 'document.querySelectorAll()' },
          { en: 'document.getElementById()', id: 'document.getElementById()' },
          { en: 'document.querySelector()', id: 'document.querySelector()' },
          { en: 'document.find()', id: 'document.find()' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'querySelector() returns the first element that matches the given selector string.',
          id: 'querySelector() mengembalikan elemen pertama yang cocok dengan string pemilih yang diberikan.'
        }
      }
    ]
  },
  {
    id: 'js-changing-content',
    topicId: 'js_n23',
    category: 'JavaScript',
    module: { number: 7, title: { en: 'DOM Manipulation', id: 'Manipulasi DOM' } },
    title: { en: 'Changing Content', id: 'Mengubah Konten' },
    description: {
      en: 'Modify text, HTML, and attributes of elements dynamically.',
      id: 'Modifikasi teks, HTML, dan atribut elemen secara dinamis.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'textContent changes the text inside an element', id: 'textContent mengubah teks di dalam elemen' },
          { en: 'innerHTML updates the HTML structure inside an element', id: 'innerHTML memperbarui struktur HTML di dalam elemen' },
          { en: 'getAttribute/setAttribute handle element attributes like src or href', id: 'getAttribute/setAttribute menangani atribut elemen seperti src atau href' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Once you have selected an element, you can change what it says or what it looks like. You can update the text content, replace the internal HTML, or change attributes like image sources.',
          id: 'Setelah Anda memilih elemen, Anda dapat mengubah apa yang dikatakannya atau tampilannya. Anda dapat memperbarui konten teks, mengganti HTML internal, atau mengubah atribut seperti sumber gambar.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'mistake',
        content: {
          en: 'Avoid using innerHTML with user-provided input, as it can lead to security vulnerabilities (XSS). Use textContent instead.',
          id: 'Hindari penggunaan innerHTML dengan input yang disediakan pengguna, karena dapat menyebabkan kerentanan keamanan (XSS). Gunakan textContent sebagai gantinya.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <div id="content">Original Text</div>
  <button id="btn">Update Content</button>

  <script>
    const div = document.getElementById('content');
    const btn = document.getElementById('btn');

    btn.onclick = () => {
      // Changing text
      div.textContent = "New Awesome Text!";
      
      // Changing HTML
      // div.innerHTML = "<strong>Bold Text!</strong>";
      
      console.log("Content updated!");
    };
  </script>
</body>
</html>`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What is the safest property to use when updating just the text inside an element?', id: 'Apa properti teraman yang digunakan saat memperbarui hanya teks di dalam elemen?' },
        options: [
          { en: 'innerHTML', id: 'innerHTML' },
          { en: 'textContent', id: 'textContent' },
          { en: 'outerHTML', id: 'outerHTML' },
          { en: 'innerText', id: 'innerText' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'textContent is safer than innerHTML because it treats all input as literal text, not HTML code.',
          id: 'textContent lebih aman daripada innerHTML karena ia memperlakukan semua input sebagai teks literal, bukan kode HTML.'
        }
      }
    ]
  },
  {
    id: 'js-changing-styles',
    topicId: 'js_n24',
    category: 'JavaScript',
    module: { number: 7, title: { en: 'DOM Manipulation', id: 'Manipulasi DOM' } },
    title: { en: 'Changing Styles', id: 'Mengubah Gaya' },
    description: {
      en: 'Control the visual appearance of elements using JavaScript.',
      id: 'Kontrol tampilan visual elemen menggunakan JavaScript.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'element.style allows direct manipulation of inline styles', id: 'element.style memungkinkan manipulasi langsung gaya inline' },
          { en: 'classList.add/remove/toggle is the preferred way to change styles', id: 'classList.add/remove/toggle adalah cara yang lebih disukai untuk mengubah gaya' },
          { en: 'CSS properties in JS use camelCase (backgroundColor)', id: 'Properti CSS di JS menggunakan camelCase (backgroundColor)' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'You can change the CSS of an element directly via the .style property, or more commonly, by adding and removing CSS classes.',
          id: 'Anda dapat mengubah CSS elemen secara langsung melalui properti .style, atau yang lebih umum, dengan menambah dan menghapus kelas CSS.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'It is usually better to define styles in CSS classes and toggle those classes in JavaScript, rather than setting individual style properties.',
          id: 'Biasanya lebih baik mendefinisikan gaya dalam kelas CSS dan mengalihkan kelas-kelas tersebut di JavaScript, daripada menyetel properti gaya individual.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    .active { background-color: yellow; padding: 10px; }
  </style>
</head>
<body>
  <div id="box">Click the button to style me</div>
  <button id="toggle-btn">Toggle Style</button>

  <script>
    const box = document.getElementById('box');
    const btn = document.getElementById('toggle-btn');

    btn.onclick = () => {
      // Method 1: Direct style (inline)
      // box.style.color = 'red';
      
      // Method 2: Class manipulation (Preferred)
      box.classList.toggle('active');
    };
  </script>
</body>
</html>`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'How would you write the CSS property "background-color" when using element.style in JavaScript?', id: 'Bagaimana Anda menulis properti CSS "background-color" saat menggunakan element.style di JavaScript?' },
        options: [
          { en: 'background-color', id: 'background-color' },
          { en: 'backgroundColor', id: 'backgroundColor' },
          { en: 'Backgroundcolor', id: 'Backgroundcolor' },
          { en: 'bg-color', id: 'bg-color' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'JavaScript uses camelCase for CSS properties that contain hyphens.',
          id: 'JavaScript menggunakan camelCase untuk properti CSS yang mengandung tanda hubung.'
        }
      }
    ]
  },
  {
    id: 'js-creating-elements',
    topicId: 'js_n25',
    category: 'JavaScript',
    module: { number: 7, title: { en: 'DOM Manipulation', id: 'Manipulasi DOM' } },
    title: { en: 'Creating & Removing Elements', id: 'Membuat & Menghapus Elemen' },
    description: {
      en: 'Dynamically build and modify the structure of your webpage.',
      id: 'Bangun dan modifikasi struktur halaman web Anda secara dinamis.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'document.createElement creates a new element in memory', id: 'document.createElement membuat elemen baru di memori' },
          { en: 'appendChild adds an element as the last child of a parent', id: 'appendChild menambahkan elemen sebagai anak terakhir dari induk' },
          { en: 'remove() deletes an element from the page', id: 'remove() menghapus elemen dari halaman' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'You can create entirely new elements from scratch and add them to the DOM. This is how dynamic lists, comments, and notifications are built.',
          id: 'Anda dapat membuat elemen yang sepenuhnya baru dari awal dan menambahkannya ke DOM. Inilah cara daftar dinamis, komentar, dan notifikasi dibuat.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'An element created with createElement won\'t appear on the page until you append it to an existing element that is already in the DOM.',
          id: 'Elemen yang dibuat dengan createElement tidak akan muncul di halaman sampai Anda melampirkannya ke elemen yang sudah ada di DOM.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'html',
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <ul id="my-list">
    <li>Existing Item</li>
  </ul>
  <button id="add-btn">Add Item</button>

  <script>
    const list = document.getElementById('my-list');
    const btn = document.getElementById('add-btn');

    btn.onclick = () => {
      // 1. Create element
      const newItem = document.createElement('li');
      
      // 2. Add content/classes
      newItem.textContent = "New Dynamic Item " + (list.children.length + 1);
      
      // 3. Append to parent
      list.appendChild(newItem);
    };
  </script>
</body>
</html>`
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What is the correct sequence to add a new <div> to the <body>?', id: 'Apa urutan yang benar untuk menambahkan <div> baru ke <body>?' },
        options: [
          { en: 'document.createElement("div") -> body.appendChild(div)', id: 'document.createElement("div") -> body.appendChild(div)' },
          { en: 'body.create("div")', id: 'body.create("div")' },
          { en: 'document.appendChild("div")', id: 'document.appendChild("div")' },
          { en: 'body.add(document.new("div"))', id: 'body.add(document.new("div"))' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'You must first create the element and then append it to a parent node.',
          id: 'Anda harus terlebih dahulu membuat elemen dan kemudian melampirkannya ke node induk.'
        }
      }
    ]
  }
];
