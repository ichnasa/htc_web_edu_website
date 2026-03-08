import type { Lesson } from './lessons';

export const JS_M4_M5_NEW: Lesson[] = [
  {
    id: 'js-parameters',
    topicId: 'js_n12',
    category: 'JavaScript',
    module: { number: 4, title: { en: 'Functions', id: 'Fungsi' } },
    title: { en: 'Parameters & Arguments', id: 'Parameter & Argumen' },
    description: {
      en: 'Learn how to pass data into functions using parameters and arguments, including default and rest parameters.',
      id: 'Pelajari cara mengirim data ke dalam fungsi menggunakan parameter dan argumen, termasuk parameter default dan rest.'
    },
    blocks: [
      {
        id: 'js-params-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Parameters are variables in function definition', id: 'Parameter adalah variabel dalam definisi fungsi' },
          { en: 'Arguments are actual values passed to the function', id: 'Argumen adalah nilai aktual yang dikirim ke fungsi' },
          { en: 'Default parameters provide fallback values', id: 'Parameter default menyediakan nilai cadangan' },
          { en: 'Rest parameters (...) collect multiple arguments into an array', id: 'Rest parameters (...) mengumpulkan banyak argumen ke dalam sebuah array' }
        ]
      },
      {
        id: 'js-params-text',
        type: 'text',
        content: {
          en: 'Functions can accept input values called parameters. When you call the function, you provide arguments. JavaScript also allows setting default values for parameters if no argument is provided.',
          id: 'Fungsi dapat menerima nilai input yang disebut parameter. Saat Anda memanggil fungsi, Anda memberikan argumen. JavaScript juga memungkinkan pengaturan nilai default untuk parameter jika tidak ada argumen yang diberikan.'
        }
      },
      {
        id: 'js-params-callout',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Primitive values (numbers, strings) are passed by value, while objects and arrays are passed by reference.',
          id: 'Nilai primitif (angka, string) dikirim berdasarkan nilai (value), sedangkan objek dan array dikirim berdasarkan referensi.'
        }
      },
      {
        id: 'js-params-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `// Function with default parameter
function greet(name = "Guest") {
  console.log("Hello, " + name + "!");
}

greet("Alice"); // Output: Hello, Alice!
greet();        // Output: Hello, Guest!

// Function with rest parameters
function sumAll(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log("Sum: " + sumAll(1, 2, 3, 4)); // Output: Sum: 10`
      },
      {
        id: 'js-params-quiz',
        type: 'quiz',
        question: {
          en: 'Which syntax is used for rest parameters?',
          id: 'Sintaks mana yang digunakan untuk rest parameters?'
        },
        options: [
          { en: '...', id: '...' },
          { en: '[]', id: '[]' },
          { en: 'args[]', id: 'args[]' },
          { en: '*', id: '*' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'The ellipsis (...) is used for rest parameters to collect remaining arguments into an array.',
          id: 'Tanda titik tiga (...) digunakan untuk rest parameters untuk mengumpulkan argumen yang tersisa ke dalam sebuah array.'
        }
      }
    ]
  },
  {
    id: 'js-return-values',
    topicId: 'js_n13',
    category: 'JavaScript',
    module: { number: 4, title: { en: 'Functions', id: 'Fungsi' } },
    title: { en: 'Return Values', id: 'Nilai Kembalian' },
    description: {
      en: 'Understand how to use the return statement to send data back from a function.',
      id: 'Pahami cara menggunakan pernyataan return untuk mengirim data kembali dari sebuah fungsi.'
    },
    blocks: [
      {
        id: 'js-return-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'The return statement stops function execution', id: 'Pernyataan return menghentikan eksekusi fungsi' },
          { en: 'Functions return undefined by default if no return is specified', id: 'Fungsi mengembalikan undefined secara default jika tidak ada return yang ditentukan' },
          { en: 'Early returns can simplify nested logic', id: 'Return awal dapat menyederhanakan logika bersarang' },
          { en: 'You can return objects or arrays to send multiple values', id: 'Anda dapat mengembalikan objek atau array untuk mengirim banyak nilai' }
        ]
      },
      {
        id: 'js-return-text',
        type: 'text',
        content: {
          en: 'The return statement specifies the value the function should output. Once return is executed, the function stops immediately. This is often used for "early returns" to handle edge cases first.',
          id: 'Pernyataan return menentukan nilai yang harus dihasilkan oleh fungsi. Setelah return dieksekusi, fungsi segera berhenti. Ini sering digunakan untuk "return awal" guna menangani kasus pengecualian terlebih dahulu.'
        }
      },
      {
        id: 'js-return-callout',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'A function can only return one thing. To return multiple values, wrap them in an object or an array.',
          id: 'Sebuah fungsi hanya dapat mengembalikan satu hal. Untuk mengembalikan banyak nilai, bungkuslah dalam sebuah objek atau array.'
        }
      },
      {
        id: 'js-return-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `function checkAge(age) {
  if (age < 0) {
    return "Invalid age"; // Early return
  }
  
  if (age >= 18) {
    return "Adult";
  } else {
    return "Minor";
  }
}

console.log(checkAge(25));  // Output: Adult
console.log(checkAge(-5));  // Output: Invalid age

// Returning multiple values
function getStats(numbers) {
  return {
    count: numbers.length,
    sum: numbers.reduce((a, b) => a + b, 0)
  };
}

const stats = getStats([10, 20, 30]);
console.log("Count: " + stats.count + ", Sum: " + stats.sum);`
      },
      {
        id: 'js-return-quiz',
        type: 'quiz',
        question: {
          en: 'What happens to the code inside a function after a return statement is executed?',
          id: 'Apa yang terjadi pada kode di dalam fungsi setelah pernyataan return dieksekusi?'
        },
        options: [
          { en: 'It continues to run', id: 'Terus berjalan' },
          { en: 'It stops immediately', id: 'Berhenti seketika' },
          { en: 'It runs one more time', id: 'Berjalan satu kali lagi' },
          { en: 'It throws an error', id: 'Menghasilkan error' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The return statement immediately terminates the execution of the function.',
          id: 'Pernyataan return segera menghentikan eksekusi fungsi.'
        }
      }
    ]
  },
  {
    id: 'js-arrow-functions',
    topicId: 'js_n14',
    category: 'JavaScript',
    module: { number: 4, title: { en: 'Functions', id: 'Fungsi' } },
    title: { en: 'Arrow Functions', id: 'Fungsi Panah' },
    description: {
      en: 'Discover the concise syntax of arrow functions and how they handle the "this" keyword.',
      id: 'Temukan sintaks ringkas dari fungsi panah (arrow functions) dan bagaimana mereka menangani kata kunci "this".'
    },
    blocks: [
      {
        id: 'js-arrow-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Shorter syntax than function expressions', id: 'Sintaks lebih pendek daripada ekspresi fungsi' },
          { en: 'Implicit return for single-line expressions', id: 'Return implisit untuk ekspresi satu baris' },
          { en: 'They do not have their own "this" binding', id: 'Mereka tidak memiliki ikatan "this" sendiri' },
          { en: 'Ideal for callbacks and short utilities', id: 'Ideal untuk callback dan utilitas pendek' }
        ]
      },
      {
        id: 'js-arrow-text',
        type: 'text',
        content: {
          en: 'Arrow functions, introduced in ES6, provide a more compact way to write functions. A key difference is that arrow functions inherit "this" from their surrounding scope, making them useful in certain object-oriented patterns.',
          id: 'Arrow functions, diperkenalkan di ES6, memberikan cara yang lebih ringkas untuk menulis fungsi. Perbedaan utamanya adalah arrow functions mewarisi "this" dari lingkup sekitarnya, menjadikannya berguna dalam pola berorientasi objek tertentu.'
        }
      },
      {
        id: 'js-arrow-callout',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'Arrow functions cannot be used as constructors (you cannot use "new" with them).',
          id: 'Arrow functions tidak dapat digunakan sebagai constructor (Anda tidak dapat menggunakan "new" bersamanya).'
        }
      },
      {
        id: 'js-arrow-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `// Traditional function expression
const add = function(a, b) {
  return a + b;
};

// Arrow function
const multiply = (a, b) => a * b; // Implicit return

console.log("Add: " + add(5, 3));      // Output: 8
console.log("Multiply: " + multiply(5, 3)); // Output: 15

// Arrow function with one parameter
const square = n => n * n;
console.log("Square: " + square(4)); // Output: 16`
      },
      {
        id: 'js-arrow-quiz',
        type: 'quiz',
        question: {
          en: 'When can an arrow function omit the "return" keyword?',
          id: 'Kapan arrow function dapat mengabaikan kata kunci "return"?'
        },
        options: [
          { en: 'Always', id: 'Selalu' },
          { en: 'When it has only one line and no curly braces', id: 'Ketika hanya memiliki satu baris dan tanpa kurung kurawal' },
          { en: 'When it has multiple parameters', id: 'Ketika memiliki banyak parameter' },
          { en: 'Never', id: 'Tidak pernah' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'If the function body consists of a single expression and no curly braces, it has an implicit return.',
          id: 'Jika isi fungsi terdiri dari satu ekspresi dan tanpa kurung kurawal, ia memiliki return implisit.'
        }
      }
    ]
  },
  {
    id: 'js-array-methods',
    topicId: 'js_n15',
    category: 'JavaScript',
    module: { number: 5, title: { en: 'Arrays', id: 'Array' } },
    title: { en: 'Array Methods', id: 'Metode Array' },
    description: {
      en: 'Master essential array methods like push, pop, shift, unshift, and more to manipulate data lists.',
      id: 'Kuasai metode array penting seperti push, pop, shift, unshift, dan lainnya untuk memanipulasi daftar data.'
    },
    blocks: [
      {
        id: 'js-methods-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'push/pop add or remove from the end', id: 'push/pop menambah atau menghapus dari akhir' },
          { en: 'shift/unshift add or remove from the beginning', id: 'shift/unshift menambah atau menghapus dari awal' },
          { en: 'splice adds/removes elements at any position', id: 'splice menambah/menghapus elemen di posisi mana pun' },
          { en: 'slice creates a copy of a portion of an array', id: 'slice membuat salinan dari sebagian array' }
        ]
      },
      {
        id: 'js-methods-text',
        type: 'text',
        content: {
          en: 'JavaScript arrays come with many built-in methods. Some methods modify the original array (mutating), while others return a new array (non-mutating). Knowing which is which is crucial for clean code.',
          id: 'Array JavaScript dilengkapi dengan banyak metode bawaan. Beberapa metode mengubah array asli (mutating), sementara yang lain mengembalikan array baru (non-mutating). Mengetahui perbedaannya sangat penting untuk kode yang bersih.'
        }
      },
      {
        id: 'js-methods-callout',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Prefer non-mutating methods (like slice, map, filter) when working with state in modern frameworks like React.',
          id: 'Lebih baik gunakan metode non-mutating (seperti slice, map, filter) saat bekerja dengan state di framework modern seperti React.'
        }
      },
      {
        id: 'js-methods-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `let fruits = ["Apple", "Banana"];

// Add/Remove from end
fruits.push("Orange"); // ["Apple", "Banana", "Orange"]
fruits.pop();          // ["Apple", "Banana"]

// Add/Remove from start
fruits.unshift("Mango"); // ["Mango", "Apple", "Banana"]
fruits.shift();          // ["Apple", "Banana"]

// Splice (index, deleteCount, item1, item2...)
fruits.splice(1, 0, "Grapes"); // Insert Grapes at index 1
console.log("Fruits: " + fruits.join(", "));

// Slice (start, end)
let favorites = fruits.slice(0, 2);
console.log("Favorites: " + favorites.join(", "));`
      },
      {
        id: 'js-methods-quiz',
        type: 'quiz',
        question: {
          en: 'Which method adds an element to the beginning of an array?',
          id: 'Metode mana yang menambahkan elemen ke awal array?'
        },
        options: [
          { en: 'push()', id: 'push()' },
          { en: 'pop()', id: 'pop()' },
          { en: 'shift()', id: 'shift()' },
          { en: 'unshift()', id: 'unshift()' }
        ],
        correctAnswer: 3,
        explanation: {
          en: 'unshift() adds one or more elements to the beginning of an array and returns the new length.',
          id: 'unshift() menambahkan satu atau lebih elemen ke awal array dan mengembalikan panjang yang baru.'
        }
      }
    ]
  },
  {
    id: 'js-array-iteration',
    topicId: 'js_n16',
    category: 'JavaScript',
    module: { number: 5, title: { en: 'Arrays', id: 'Array' } },
    title: { en: 'Array Iteration', id: 'Iterasi Array' },
    description: {
      en: 'Learn powerful iteration methods like forEach, map, filter, and reduce to process array data efficiently.',
      id: 'Pelajari metode iterasi yang kuat seperti forEach, map, filter, dan reduce untuk memproses data array secara efisien.'
    },
    blocks: [
      {
        id: 'js-iteration-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'forEach executes a function for each element', id: 'forEach mengeksekusi fungsi untuk setiap elemen' },
          { en: 'map creates a new array with transformed elements', id: 'map membuat array baru dengan elemen yang sudah diubah' },
          { en: 'filter creates a new array with elements that pass a test', id: 'filter membuat array baru dengan elemen yang lulus pengujian' },
          { en: 'reduce boils an array down to a single value', id: 'reduce menyusutkan array menjadi satu nilai tunggal' }
        ]
      },
      {
        id: 'js-iteration-text',
        type: 'text',
        content: {
          en: 'Instead of using traditional for loops, JavaScript provides high-order functions to iterate over arrays. These methods make your code more readable and expressive by focusing on what you want to achieve.',
          id: 'Alih-alih menggunakan loop for tradisional, JavaScript menyediakan high-order functions untuk mengiterasi array. Metode-metode ini membuat kode Anda lebih mudah dibaca dan ekspresif dengan fokus pada apa yang ingin Anda capai.'
        }
      },
      {
        id: 'js-iteration-callout',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'You can chain these methods together! For example: arr.filter(...).map(...).',
          id: 'Anda dapat merantai (chaining) metode-metode ini! Contoh: arr.filter(...).map(...).'
        }
      },
      {
        id: 'js-iteration-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `const numbers = [1, 2, 3, 4, 5];

// Map: Square all numbers
const squared = numbers.map(n => n * n);
console.log("Squared: " + squared);

// Filter: Only even numbers
const evens = numbers.filter(n => n % 2 === 0);
console.log("Evens: " + evens);

// Reduce: Sum of all numbers
const sum = numbers.reduce((total, n) => total + n, 0);
console.log("Total Sum: " + sum);

// forEach: Just print them
numbers.forEach(n => console.log("Item: " + n));`
      },
      {
        id: 'js-iteration-quiz',
        type: 'quiz',
        question: {
          en: 'Which method returns a new array with elements that meet a certain condition?',
          id: 'Metode mana yang mengembalikan array baru dengan elemen yang memenuhi kondisi tertentu?'
        },
        options: [
          { en: 'map()', id: 'map()' },
          { en: 'filter()', id: 'filter()' },
          { en: 'forEach()', id: 'forEach()' },
          { en: 'reduce()', id: 'reduce()' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The filter() method creates a new array with all elements that pass the test implemented by the provided function.',
          id: 'Metode filter() membuat array baru dengan semua elemen yang lulus pengujian yang diimplementasikan oleh fungsi yang diberikan.'
        }
      }
    ]
  },
  {
    id: 'js-array-sort',
    topicId: 'js_n17',
    category: 'JavaScript',
    module: { number: 5, title: { en: 'Arrays', id: 'Array' } },
    title: { en: 'Sorting & Searching', id: 'Pengurutan & Pencarian' },
    description: {
      en: 'Learn how to sort arrays and search for specific elements using built-in methods.',
      id: 'Pelajari cara mengurutkan array dan mencari elemen tertentu menggunakan metode bawaan.'
    },
    blocks: [
      {
        id: 'js-sort-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'sort() sorts elements as strings by default', id: 'sort() mengurutkan elemen sebagai string secara default' },
          { en: 'Compare functions are needed for numerical sorting', id: 'Fungsi pembanding diperlukan untuk pengurutan numerik' },
          { en: 'indexOf() finds the index of a value', id: 'indexOf() menemukan indeks dari sebuah nilai' },
          { en: 'includes() checks if an array contains a value', id: 'includes() memeriksa apakah array berisi sebuah nilai' }
        ]
      },
      {
        id: 'js-sort-text',
        type: 'text',
        content: {
          en: 'Sorting and searching are common tasks. The sort() method is powerful but can be tricky with numbers because it defaults to alphabetical sorting. Methods like includes() and find() help you locate data quickly.',
          id: 'Mengurutkan dan mencari adalah tugas umum. Metode sort() sangat kuat tetapi bisa membingungkan dengan angka karena default-nya adalah pengurutan alfabetis. Metode seperti includes() dan find() membantu Anda menemukan data dengan cepat.'
        }
      },
      {
        id: 'js-sort-callout',
        type: 'callout',
        variant: 'mistake',
        content: {
          en: 'Be careful! sort() modifies the original array. Use [...arr].sort() to keep the original intact.',
          id: 'Hati-hati! sort() mengubah array asli. Gunakan [...arr].sort() untuk menjaga array asli tetap utuh.'
        }
      },
      {
        id: 'js-sort-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `const scores = [40, 100, 1, 5, 25];

// Default sort (alphabetical!)
console.log("String sort: " + [...scores].sort());

// Numerical sort
const sortedScores = [...scores].sort((a, b) => a - b);
console.log("Numerical sort: " + sortedScores);

// Searching
const fruits = ["Apple", "Orange", "Banana"];
console.log("Has Banana? " + fruits.includes("Banana"));
console.log("Index of Orange: " + fruits.indexOf("Orange"));

const firstLargeScore = scores.find(s => s > 50);
console.log("First score > 50: " + firstLargeScore);`
      },
      {
        id: 'js-sort-quiz',
        type: 'quiz',
        question: {
          en: 'How do you correctly sort numbers in ascending order?',
          id: 'Bagaimana cara mengurutkan angka secara menaik (ascending) dengan benar?'
        },
        options: [
          { en: 'array.sort()', id: 'array.sort()' },
          { en: 'array.sort((a, b) => a - b)', id: 'array.sort((a, b) => a - b)' },
          { en: 'array.sort((a, b) => b - a)', id: 'array.sort((a, b) => b - a)' },
          { en: 'array.reverse()', id: 'array.reverse()' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'By providing a compare function (a, b) => a - b, the sort method knows how to handle numerical values correctly.',
          id: 'Dengan memberikan fungsi pembanding (a, b) => a - b, metode sort tahu cara menangani nilai numerik dengan benar.'
        }
      }
    ]
  }
];
