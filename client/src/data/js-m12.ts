import type { Lesson } from './lessons';

export const JS_M12_NEW: Lesson[] = [
  {
    id: 'js-template-literals',
    topicId: 'js_n39',
    category: 'JavaScript',
    module: { number: 12, title: { en: 'Modern JavaScript', id: 'JavaScript Modern' } },
    title: { en: 'Template Literals', id: 'Template Literal' },
    description: {
      en: 'Learn how to use backticks for powerful string interpolation and multiline strings.',
      id: 'Pelajari cara menggunakan backtick untuk interpolasi string yang kuat dan string multibaris.'
    },
    blocks: [
      {
        id: 'js-m12-l1-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Backticks (`) define template literals', id: 'Backtick (`) mendefinisikan template literal' },
          { en: 'Use ${expression} for string interpolation', id: 'Gunakan ${expression} untuk interpolasi string' },
          { en: 'Template literals support multiline strings naturally', id: 'Template literal mendukung string multibaris secara alami' },
          { en: 'Tagged templates allow processing literals with functions', id: 'Tagged template memungkinkan pemrosesan literal dengan fungsi' }
        ]
      },
      {
        id: 'js-m12-l1-t1',
        type: 'text',
        content: {
          en: 'Template literals are a modern way to work with strings in JavaScript. Unlike single or double quotes, they use backticks (`) and allow you to embed variables directly into the string.',
          id: 'Template literal adalah cara modern untuk bekerja dengan string di JavaScript. Berbeda dengan tanda kutip tunggal atau ganda, mereka menggunakan backtick (`) dan memungkinkan Anda memasukkan variabel secara langsung ke dalam string.'
        }
      },
      {
        id: 'js-m12-l1-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'You can put any valid JavaScript expression inside ${}, including function calls and math operations!',
          id: 'Anda dapat menempatkan ekspresi JavaScript apa pun yang valid di dalam ${}, termasuk pemanggilan fungsi dan operasi matematika!'
        }
      },
      {
        id: 'js-m12-l1-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `const name = "Budi";
const age = 25;

// Traditional concatenation
console.log("Hello, my name is " + name + " and I am " + age + " years old.");

// Modern Template Literals
console.log(\`Hello, my name is \${name} and I am \${age} years old.\`);

// Multiline strings
const poem = \`
  Roses are red,
  Violets are blue,
  JavaScript is fun,
  And so are you!
\`;
console.log(poem);`
      },
      {
        id: 'js-m12-l1-q1',
        type: 'quiz',
        question: { en: 'Which character is used to define a template literal?', id: 'Karakter mana yang digunakan untuk mendefinisikan template literal?' },
        options: [
          { en: "Single quote (')", id: "Kutip tunggal (')" },
          { en: 'Double quote (")', id: 'Kutip ganda (")' },
          { en: 'Backtick (`)', id: 'Backtick (`' },
          { en: 'Forward slash (/)', id: 'Garis miring (/)' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'Template literals are always enclosed in backticks (`).',
          id: 'Template literal selalu diapit oleh backtick (`).'
        }
      }
    ]
  },
  {
    id: 'js-destructuring',
    topicId: 'js_n40',
    category: 'JavaScript',
    module: { number: 12, title: { en: 'Modern JavaScript', id: 'JavaScript Modern' } },
    title: { en: 'Destructuring', id: 'Destrukturisasi' },
    description: {
      en: 'Master the syntax for extracting values from arrays and objects into distinct variables.',
      id: 'Kuasai sintaksis untuk mengekstrak nilai dari array dan objek ke dalam variabel yang terpisah.'
    },
    blocks: [
      {
        id: 'js-m12-l2-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Unpack values from arrays or properties from objects', id: 'Bongkar nilai dari array atau properti dari objek' },
          { en: 'Use [a, b] for arrays and {x, y} for objects', id: 'Gunakan [a, b] untuk array dan {x, y} untuk objek' },
          { en: 'Set default values during extraction', id: 'Tetapkan nilai default selama ekstraksi' },
          { en: 'Rename object properties during destructuring', id: 'Ubah nama properti objek selama destrukturisasi' }
        ]
      },
      {
        id: 'js-m12-l2-t1',
        type: 'text',
        content: {
          en: 'Destructuring assignment allows you to "unpack" values from arrays, or properties from objects, into distinct variables in a very concise way.',
          id: 'Penetapan destrukturisasi memungkinkan Anda untuk "membongkar" nilai dari array, atau properti dari objek, ke dalam variabel yang terpisah dengan cara yang sangat ringkas.'
        }
      },
      {
        id: 'js-m12-l2-c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Destructuring does not modify the original array or object; it only creates new variables from its parts.',
          id: 'Destrukturisasi tidak mengubah array atau objek asli; ia hanya membuat variabel baru dari bagian-bagiannya.'
        }
      },
      {
        id: 'js-m12-l2-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `// Array Destructuring
const colors = ["red", "green", "blue"];
const [first, second] = colors;
console.log(first, second); // red green

// Object Destructuring
const person = { name: "Siti", age: 30, city: "Jakarta" };
const { name, city, job = "Developer" } = person;
console.log(name, city, job); // Siti Jakarta Developer

// Renaming during destructuring
const { name: fullName } = person;
console.log(fullName); // Siti`
      },
      {
        id: 'js-m12-l2-q1',
        type: 'quiz',
        question: { en: 'How do you rename a variable while destructuring an object?', id: 'Bagaimana cara mengubah nama variabel saat mendestrukturisasi objek?' },
        options: [
          { en: '{ name as fullName }', id: '{ name as fullName }' },
          { en: '{ name: fullName }', id: '{ name: fullName }' },
          { en: '{ name -> fullName }', id: '{ name -> fullName }' },
          { en: '[ name: fullName ]', id: '[ name: fullName ]' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'Use the colon (:) syntax to assign the property to a new variable name.',
          id: 'Gunakan sintaksis titik dua (:) untuk menetapkan properti ke nama variabel baru.'
        }
      }
    ]
  },
  {
    id: 'js-spread-rest',
    topicId: 'js_n41',
    category: 'JavaScript',
    module: { number: 12, title: { en: 'Modern JavaScript', id: 'JavaScript Modern' } },
    title: { en: 'Spread & Rest Operators', id: 'Operator Spread & Rest' },
    description: {
      en: 'Learn how the triple-dot (...) operator works for expanding and collecting data.',
      id: 'Pelajari cara kerja operator tiga titik (...) untuk memperluas dan mengumpulkan data.'
    },
    blocks: [
      {
        id: 'js-m12-l3-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Spread expands elements (arrays/objects)', id: 'Spread memperluas elemen (array/objek)' },
          { en: 'Rest collects elements into an array', id: 'Rest mengumpulkan elemen ke dalam array' },
          { en: 'Useful for cloning and merging data', id: 'Berguna untuk mengkloning dan menggabungkan data' },
          { en: 'Rest is used in function parameters', id: 'Rest digunakan dalam parameter fungsi' }
        ]
      },
      {
        id: 'js-m12-l3-t1',
        type: 'text',
        content: {
          en: 'The triple-dot (...) syntax has two main uses. As a **Spread** operator, it expands an array or object into its individual elements. As a **Rest** operator, it collects multiple elements into a single array.',
          id: 'Sintaksis tiga titik (...) memiliki dua kegunaan utama. Sebagai operator **Spread**, ia memperluas array atau objek ke dalam elemen-elemen individualnya. Sebagai operator **Rest**, ia mengumpulkan beberapa elemen ke dalam satu array.'
        }
      },
      {
        id: 'js-m12-l3-c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Use the spread operator for shallow cloning of arrays and objects to avoid unintended side effects from shared references.',
          id: 'Gunakan operator spread untuk kloning dangkal array dan objek guna menghindari efek samping yang tidak diinginkan dari referensi bersama.'
        }
      },
      {
        id: 'js-m12-l3-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `// Spread: Merging Arrays
const part1 = [1, 2];
const part2 = [3, 4];
const combined = [...part1, ...part2];
console.log(combined); // [1, 2, 3, 4]

// Spread: Cloning Objects
const original = { a: 1, b: 2 };
const clone = { ...original, c: 3 };
console.log(clone); // {a: 1, b: 2, c: 3}

// Rest: Function Parameters
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4)); // 10`
      },
      {
        id: 'js-m12-l3-q1',
        type: 'quiz',
        question: { en: 'What does the Rest operator do in a function parameter?', id: 'Apa yang dilakukan operator Rest dalam parameter fungsi?' },
        options: [
          { en: 'It spreads an array into arguments', id: 'Ia menyebarkan array ke dalam argumen' },
          { en: 'It collects all remaining arguments into an array', id: 'Ia mengumpulkan semua argumen yang tersisa ke dalam sebuah array' },
          { en: 'It deletes the extra arguments', id: 'Ia menghapus argumen tambahan' },
          { en: 'It throws an error if there are too many arguments', id: 'Ia melemparkan error jika ada terlalu banyak argumen' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The rest operator collects the "rest" of the arguments into a single array.',
          id: 'Operator rest mengumpulkan "sisa" argumen ke dalam satu array.'
        }
      }
    ]
  },
  {
    id: 'js-modules',
    topicId: 'js_n42',
    category: 'JavaScript',
    module: { number: 12, title: { en: 'Modern JavaScript', id: 'JavaScript Modern' } },
    title: { en: 'ES Modules', id: 'ES Module' },
    description: {
      en: 'Learn how to organize your code across multiple files using export and import.',
      id: 'Pelajari cara mengatur kode Anda di beberapa file menggunakan export dan import.'
    },
    blocks: [
      {
        id: 'js-m12-l4-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Modules help organize code into smaller files', id: 'Module membantu mengatur kode ke dalam file yang lebih kecil' },
          { en: 'Use export to share variables/functions', id: 'Gunakan export untuk berbagi variabel/fungsi' },
          { en: 'Use import to bring in external code', id: 'Gunakan import untuk memasukkan kode eksternal' },
          { en: 'Named exports vs Default exports', id: 'Named export vs Default export' }
        ]
      },
      {
        id: 'js-m12-l4-t1',
        type: 'text',
        content: {
          en: 'ES Modules are the official standard for organizing JavaScript code into separate files. This makes code more maintainable, reusable, and prevents global scope pollution.',
          id: 'ES Module adalah standar resmi untuk mengatur kode JavaScript ke dalam file-file terpisah. Ini membuat kode lebih mudah dipelihara, dapat digunakan kembali, dan mencegah polusi cakupan global.'
        }
      },
      {
        id: 'js-m12-l4-c1',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'When using modules in HTML, you must add type="module" to your <script> tag!',
          id: 'Saat menggunakan module di HTML, Anda harus menambahkan type="module" pada tag <script> Anda!'
        }
      },
      {
        id: 'js-m12-l4-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `// --- mathUtils.js (Virtual file) ---
// export const add = (a, b) => a + b;
// export default function multiply(a, b) { return a * b; }

// --- main.js ---
// Imagine importing those here:
// import multiply, { add } from './mathUtils.js';

const add = (a, b) => a + b;
function multiply(a, b) { return a * b; }

console.log("Adding: " + add(5, 3));
console.log("Multiplying: " + multiply(5, 3));`
      },
      {
        id: 'js-m12-l4-q1',
        type: 'quiz',
        question: { en: 'How many default exports can a single module have?', id: 'Berapa banyak default export yang dapat dimiliki oleh satu module?' },
        options: [
          { en: 'Zero', id: 'Nol' },
          { en: 'Exactly one', id: 'Tepat satu' },
          { en: 'Unlimited', id: 'Tidak terbatas' },
          { en: 'One per function', id: 'Satu per fungsi' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'A module can have multiple named exports but only one default export.',
          id: 'Sebuah module dapat memiliki beberapa named export tetapi hanya satu default export.'
        }
      }
    ]
  }
];
