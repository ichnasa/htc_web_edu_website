import type { Lesson } from './lessons';

export const JS_M2_M3_NEW: Lesson[] = [
  {
    id: 'js-if-statements',
    topicId: 'js_n05',
    category: 'JavaScript',
    module: { number: 2, title: { en: 'Control Flow', id: 'Alur Kontrol' } },
    title: { en: 'If Statements', id: 'Pernyataan If' },
    description: {
      en: 'Learn how to make decisions in your code using if, else if, and else blocks.',
      id: 'Pelajari cara membuat keputusan dalam kode Anda menggunakan blok if, else if, dan else.'
    },
    blocks: [
      {
        id: 'js-m2-kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Use "if" to execute code only if a condition is true', id: 'Gunakan "if" untuk menjalankan kode hanya jika kondisi bernilai benar' },
          { en: '"else" provides a fallback when the condition is false', id: '"else" menyediakan cadangan ketika kondisi bernilai salah' },
          { en: 'Truthy and Falsy values determine condition results', id: 'Nilai Truthy dan Falsy menentukan hasil kondisi' },
          { en: 'The Ternary operator is a shorthand for simple if-else', id: 'Operator Ternary adalah singkatan untuk if-else sederhana' }
        ]
      },
      {
        id: 'js-m2-t1',
        type: 'text',
        content: {
          en: 'Control flow allows your program to skip or repeat parts of code based on conditions. The most common way to do this is with an "if" statement. In JavaScript, values like 0, "", null, undefined, and NaN are "falsy", while almost everything else is "truthy".',
          id: 'Alur kontrol memungkinkan program Anda untuk melewati atau mengulang bagian kode berdasarkan kondisi. Cara paling umum untuk melakukannya adalah dengan pernyataan "if". Di JavaScript, nilai seperti 0, "", null, undefined, dan NaN adalah "falsy", sementara hampir semua hal lainnya adalah "truthy".'
        }
      },
      {
        id: 'js-m2-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'You can use the ternary operator `condition ? exprIfTrue : exprIfFalse` for quick assignments.',
          id: 'Anda dapat menggunakan operator ternary `kondisi ? ekspresiJikaBenar : ekspresiJikaSalah` untuk penetapan cepat.'
        }
      },
      {
        id: 'js-m2-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `let hour = 14;

if (hour < 12) {
  console.log("Good morning!");
} else if (hour < 18) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}

// Ternary example
let status = hour < 18 ? "Working" : "Relaxing";
console.log("Status: " + status);`
      },
      {
        id: 'js-m2-q1',
        type: 'quiz',
        question: { en: 'Which of these is a "falsy" value in JavaScript?', id: 'Manakah dari nilai berikut yang merupakan nilai "falsy" di JavaScript?' },
        options: [
          { en: 'The number 1', id: 'Angka 1' },
          { en: 'An empty string ""', id: 'String kosong ""' },
          { en: 'The string "false"', id: 'String "false"' },
          { en: 'An empty array []', id: 'Array kosong []' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'An empty string "" is one of the standard falsy values. Empty arrays and objects are actually truthy!',
          id: 'String kosong "" adalah salah satu nilai falsy standar. Array dan objek kosong sebenarnya bernilai truthy!'
        }
      }
    ]
  },
  {
    id: 'js-comparison-operators',
    topicId: 'js_n06',
    category: 'JavaScript',
    module: { number: 2, title: { en: 'Control Flow', id: 'Alur Kontrol' } },
    title: { en: 'Comparison Operators', id: 'Operator Perbandingan' },
    description: {
      en: 'Understand how to compare values and the difference between loose and strict equality.',
      id: 'Pahami cara membandingkan nilai dan perbedaan antara kesetaraan longgar dan ketat.'
    },
    blocks: [
      {
        id: 'js-m2-kc2',
        type: 'key-concepts',
        concepts: [
          { en: 'Always prefer strict equality (===) over loose equality (==)', id: 'Selalu utamakan kesetaraan ketat (===) daripada kesetaraan longgar (==)' },
          { en: 'Strict equality compares both value and type', id: 'Kesetaraan ketat membandingkan nilai dan tipe data' },
          { en: 'Type coercion happens with loose comparison', id: 'Koersi tipe terjadi pada perbandingan longgar' },
          { en: 'Use <, >, <=, and >= for numeric comparisons', id: 'Gunakan <, >, <=, dan >= untuk perbandingan angka' }
        ]
      },
      {
        id: 'js-m2-t2',
        type: 'text',
        content: {
          en: 'JavaScript has two ways to check equality. The "loose" equality (==) tries to convert types before comparing (coercion), which can lead to confusing results. The "strict" equality (===) checks both value and type without conversion.',
          id: 'JavaScript memiliki dua cara untuk memeriksa kesetaraan. Kesetaraan "longgar" (==) mencoba mengubah tipe data sebelum membandingkan (koersi), yang dapat menyebabkan hasil yang membingungkan. Kesetaraan "ketat" (===) memeriksa nilai dan tipe tanpa konversi.'
        }
      },
      {
        id: 'js-m2-c2',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Avoid == and !=. Using === and !== prevents bugs caused by unexpected type conversion.',
          id: 'Hindari == dan !=. Menggunakan === dan !== mencegah bug yang disebabkan oleh konversi tipe yang tidak terduga.'
        }
      },
      {
        id: 'js-m2-e2',
        type: 'editor',
        language: 'javascript',
        initialCode: `console.log("5 == '5' is:", 5 == '5');   // true (loose)
console.log("5 === '5' is:", 5 === '5'); // false (strict)

let age = 20;
console.log("Is adult?", age >= 18);
console.log("Is not 10?", age !== 10);`
      },
      {
        id: 'js-m2-q2',
        type: 'quiz',
        question: { en: 'What is the result of: 0 === false?', id: 'Apa hasil dari: 0 === false?' },
        options: [
          { en: 'true', id: 'true' },
          { en: 'false', id: 'false' },
          { en: 'undefined', id: 'undefined' },
          { en: 'null', id: 'null' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'False. While both are falsy, strict equality (===) sees they are different types: 0 is a Number and false is a Boolean.',
          id: 'Salah. Meskipun keduanya bersifat falsy, kesetaraan ketat (===) melihat bahwa mereka adalah tipe yang berbeda: 0 adalah Angka dan false adalah Boolean.'
        }
      }
    ]
  },
  {
    id: 'js-logical-operators',
    topicId: 'js_n07',
    category: 'JavaScript',
    module: { number: 2, title: { en: 'Control Flow', id: 'Alur Kontrol' } },
    title: { en: 'Logical Operators', id: 'Operator Logika' },
    description: {
      en: 'Combine multiple conditions using AND, OR, and NOT operators.',
      id: 'Gabungkan beberapa kondisi menggunakan operator AND, OR, dan NOT.'
    },
    blocks: [
      {
        id: 'js-m2-kc3',
        type: 'key-concepts',
        concepts: [
          { en: '&& (AND) is true only if both sides are true', id: '&& (AND) bernilai benar hanya jika kedua sisi benar' },
          { en: '|| (OR) is true if at least one side is true', id: '|| (OR) bernilai benar jika setidaknya satu sisi benar' },
          { en: '! (NOT) flips a boolean value', id: '! (NOT) membalikkan nilai boolean' },
          { en: 'Short-circuit evaluation stops as soon as the result is known', id: 'Evaluasi short-circuit berhenti segera setelah hasil diketahui' }
        ]
      },
      {
        id: 'js-m2-t3',
        type: 'text',
        content: {
          en: 'Logical operators allow you to build complex conditions. They use "short-circuiting": for example, in an OR (||) operation, if the first part is true, JavaScript doesn\'t even look at the second part because the result is already guaranteed to be true.',
          id: 'Operator logika memungkinkan Anda membangun kondisi yang kompleks. Mereka menggunakan "short-circuiting": misalnya, dalam operasi OR (||), jika bagian pertama benar, JavaScript bahkan tidak melihat bagian kedua karena hasilnya sudah dijamin benar.'
        }
      },
      {
        id: 'js-m2-c3',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'The Nullish Coalescing operator (??) is a modern alternative to || for providing default values without catching falsy but valid values like 0 or "".',
          id: 'Operator Nullish Coalescing (??) adalah alternatif modern untuk || untuk memberikan nilai default tanpa menangkap nilai falsy yang valid seperti 0 atau "".'
        }
      },
      {
        id: 'js-m2-e3',
        type: 'editor',
        language: 'javascript',
        initialCode: `let hasMilk = true;
let hasEggs = false;

console.log("Can make omelette?", hasMilk && hasEggs);
console.log("Can make cereal?", hasMilk || hasEggs);

let username = "";
let displayName = username || "Guest";
console.log("Display Name (||):", displayName);

let score = 0;
let finalScore = score ?? 10;
console.log("Final Score (??):", finalScore);`
      },
      {
        id: 'js-m2-q3',
        type: 'quiz',
        question: { en: 'Which operator returns true if at least one condition is true?', id: 'Operator mana yang mengembalikan true jika setidaknya satu kondisi benar?' },
        options: [
          { en: '&&', id: '&&' },
          { en: '||', id: '||' },
          { en: '!', id: '!' },
          { en: '??', id: '??' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The OR operator (||) returns true if either the left or the right side (or both) is truthy.',
          id: 'Operator OR (||) mengembalikan true jika sisi kiri atau sisi kanan (atau keduanya) bernilai truthy.'
        }
      }
    ]
  },
  {
    id: 'js-switch',
    topicId: 'js_n08',
    category: 'JavaScript',
    module: { number: 2, title: { en: 'Control Flow', id: 'Alur Kontrol' } },
    title: { en: 'Switch Statements', id: 'Pernyataan Switch' },
    description: {
      en: 'Use switch statements to handle multiple discrete values for a single variable.',
      id: 'Gunakan pernyataan switch untuk menangani beberapa nilai diskrit untuk satu variabel.'
    },
    blocks: [
      {
        id: 'js-m2-kc4',
        type: 'key-concepts',
        concepts: [
          { en: 'Switch is cleaner than many if-else if blocks', id: 'Switch lebih bersih daripada banyak blok if-else if' },
          { en: 'Always include a "break" to prevent falling through to the next case', id: 'Selalu sertakan "break" untuk mencegah berlanjut ke case berikutnya' },
          { en: '"default" acts like the final "else"', id: '"default" bertindak seperti "else" terakhir' },
          { en: 'Switch uses strict equality (===) for comparisons', id: 'Switch menggunakan kesetaraan ketat (===) untuk perbandingan' }
        ]
      },
      {
        id: 'js-m2-t4',
        type: 'text',
        content: {
          en: 'When you have a single variable that could be one of many specific values, a switch statement is often more readable than a long chain of if-else if statements.',
          id: 'Ketika Anda memiliki satu variabel yang bisa bernilai salah satu dari banyak nilai spesifik, pernyataan switch seringkali lebih mudah dibaca daripada rangkaian panjang pernyataan if-else if.'
        }
      },
      {
        id: 'js-m2-c4',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'Forgetting the `break` keyword will cause the code to continue executing the next case even if it doesn\'t match!',
          id: 'Melupakan kata kunci `break` akan menyebabkan kode terus menjalankan case berikutnya bahkan jika tidak cocok!'
        }
      },
      {
        id: 'js-m2-e4',
        type: 'editor',
        language: 'javascript',
        initialCode: `let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the week!");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("It's the weekend!");
    break;
  default:
    console.log("Just a regular day.");
}`
      },
      {
        id: 'js-m2-q4',
        type: 'quiz',
        question: { en: 'What happens if you omit the "break" statement in a switch case?', id: 'Apa yang terjadi jika Anda menghilangkan pernyataan "break" dalam sebuah case switch?' },
        options: [
          { en: 'The code throws an error', id: 'Kode menghasilkan kesalahan' },
          { en: 'It automatically stops after the case', id: 'Otomatis berhenti setelah case tersebut' },
          { en: 'It falls through to the next case', id: 'Berlanjut menjalankan case berikutnya' },
          { en: 'The default case is executed immediately', id: 'Case default segera dijalankan' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'Without a break, execution "falls through" to the subsequent cases until a break or the end of the switch is reached.',
          id: 'Tanpa break, eksekusi akan terus berlanjut ke case-case berikutnya sampai ditemukan break atau mencapai akhir switch.'
        }
      }
    ]
  },
  {
    id: 'js-for-loop',
    topicId: 'js_n09',
    category: 'JavaScript',
    module: { number: 3, title: { en: 'Loops', id: 'Perulangan' } },
    title: { en: 'For Loop', id: 'Perulangan For' },
    description: {
      en: 'Master the classic for loop and its modern variations like for...of.',
      id: 'Kuasai perulangan for klasik dan variasi modernnya seperti for...of.'
    },
    blocks: [
      {
        id: 'js-m3-kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'Classic for loop uses: initialization, condition, and increment', id: 'Perulangan for klasik menggunakan: inisialisasi, kondisi, dan inkremen' },
          { en: 'Use "for...of" to iterate over array elements directly', id: 'Gunakan "for...of" untuk melakukan iterasi pada elemen array secara langsung' },
          { en: 'Use "for...in" to iterate over object properties', id: 'Gunakan "for...in" untuk melakukan iterasi pada properti objek' },
          { en: 'Loops are essential for processing collections of data', id: 'Perulangan sangat penting untuk memproses koleksi data' }
        ]
      },
      {
        id: 'js-m3-t1',
        type: 'text',
        content: {
          en: 'Loops allow you to run the same block of code multiple times. The classic "for" loop gives you full control over the start, end, and step. The "for...of" loop is a simpler way to go through every item in an array.',
          id: 'Perulangan memungkinkan Anda menjalankan blok kode yang sama berkali-kali. Perulangan "for" klasik memberi Anda kontrol penuh atas awal, akhir, dan langkah. Perulangan "for...of" adalah cara yang lebih sederhana untuk menelusuri setiap item dalam array.'
        }
      },
      {
        id: 'js-m3-c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'When you just need the values from an array, `for...of` is much cleaner and less prone to errors than the classic `for` loop.',
          id: 'Saat Anda hanya membutuhkan nilai dari sebuah array, `for...of` jauh lebih bersih dan kurang rentan terhadap kesalahan daripada perulangan `for` klasik.'
        }
      },
      {
        id: 'js-m3-e1',
        type: 'editor',
        language: 'javascript',
        initialCode: `// Classic for loop
console.log("Counting:");
for (let i = 1; i <= 3; i++) {
  console.log(i);
}

// for...of loop
let fruits = ["Apple", "Banana", "Cherry"];
console.log("\\nFruits:");
for (let fruit of fruits) {
  console.log(fruit);
}`
      },
      {
        id: 'js-m3-q1',
        type: 'quiz',
        question: { en: 'Which loop is best for iterating over values in an array?', id: 'Perulangan mana yang terbaik untuk melakukan iterasi pada nilai dalam sebuah array?' },
        options: [
          { en: 'for...in', id: 'for...in' },
          { en: 'for...of', id: 'for...of' },
          { en: 'switch', id: 'switch' },
          { en: 'if...else', id: 'if...else' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'for...of is specifically designed to iterate over iterable objects like arrays, providing the values directly.',
          id: 'for...of dirancang khusus untuk melakukan iterasi pada objek yang dapat diiterasi seperti array, memberikan nilainya secara langsung.'
        }
      }
    ]
  },
  {
    id: 'js-while-loop',
    topicId: 'js_n10',
    category: 'JavaScript',
    module: { number: 3, title: { en: 'Loops', id: 'Perulangan' } },
    title: { en: 'While Loop', id: 'Perulangan While' },
    description: {
      en: 'Learn to use while and do...while loops for conditions where the number of iterations is unknown.',
      id: 'Pelajari cara menggunakan perulangan while dan do...while untuk kondisi di mana jumlah iterasi tidak diketahui.'
    },
    blocks: [
      {
        id: 'js-m3-kc2',
        type: 'key-concepts',
        concepts: [
          { en: '"while" checks the condition BEFORE running the code', id: '"while" memeriksa kondisi SEBELUM menjalankan kode' },
          { en: '"do...while" always runs the code AT LEAST ONCE', id: '"do...while" selalu menjalankan kode SETIDAKNYA SEKALI' },
          { en: 'Infinite loops occur if the condition never becomes false', id: 'Perulangan tak terbatas terjadi jika kondisi tidak pernah menjadi salah' },
          { en: 'Use while loops when you don\'t know how many times to repeat', id: 'Gunakan perulangan while ketika Anda tidak tahu berapa kali harus mengulang' }
        ]
      },
      {
        id: 'js-m3-t2',
        type: 'text',
        content: {
          en: 'A while loop continues as long as a condition is true. Be careful to always update something inside the loop so the condition eventually becomes false, otherwise your program will freeze in an "infinite loop".',
          id: 'Perulangan while berlanjut selama kondisi bernilai benar. Berhati-hatilah untuk selalu memperbarui sesuatu di dalam perulangan agar kondisi akhirnya menjadi salah, jika tidak program Anda akan membeku dalam "perulangan tak terbatas".'
        }
      },
      {
        id: 'js-m3-c2',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'Always ensure your loop has a "stopping condition" that will eventually be met.',
          id: 'Selalu pastikan perulangan Anda memiliki "kondisi berhenti" yang pada akhirnya akan terpenuhi.'
        }
      },
      {
        id: 'js-m3-e2',
        type: 'editor',
        language: 'javascript',
        initialCode: `let count = 3;

console.log("While loop:");
while (count > 0) {
  console.log(count);
  count--;
}

let i = 0;
console.log("\\nDo...While loop:");
do {
  console.log("Runs once even if condition is false");
  i++;
} while (i < 0);`
      },
      {
        id: 'js-m3-q2',
        type: 'quiz',
        question: { en: 'What is the main difference between while and do...while?', id: 'Apa perbedaan utama antara while dan do...while?' },
        options: [
          { en: 'While loops are faster', id: 'Perulangan while lebih cepat' },
          { en: 'Do...while runs at least once regardless of the condition', id: 'Do...while berjalan setidaknya sekali terlepas dari kondisinya' },
          { en: 'While loops can only count upwards', id: 'Perulangan while hanya bisa menghitung maju' },
          { en: 'There is no difference', id: 'Tidak ada perbedaan' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'The do...while loop executes the code block first, then checks the condition, ensuring at least one execution.',
          id: 'Perulangan do...while mengeksekusi blok kode terlebih dahulu, baru kemudian memeriksa kondisinya, menjamin setidaknya satu kali eksekusi.'
        }
      }
    ]
  },
  {
    id: 'js-break-continue',
    topicId: 'js_n11',
    category: 'JavaScript',
    module: { number: 3, title: { en: 'Loops', id: 'Perulangan' } },
    title: { en: 'Break & Continue', id: 'Break & Continue' },
    description: {
      en: 'Control the flow of loops by exiting early or skipping iterations.',
      id: 'Kontrol alur perulangan dengan keluar lebih awal atau melewatkan iterasi.'
    },
    blocks: [
      {
        id: 'js-m3-kc3',
        type: 'key-concepts',
        concepts: [
          { en: '"break" exits the entire loop immediately', id: '"break" segera keluar dari seluruh perulangan' },
          { en: '"continue" skips the rest of the current iteration', id: '"continue" melewatkan sisa iterasi saat ini' },
          { en: 'Use break to stop searching once a value is found', id: 'Gunakan break untuk berhenti mencari setelah nilai ditemukan' },
          { en: 'Use continue to filter out certain items during a loop', id: 'Gunakan continue untuk menyaring item tertentu selama perulangan' }
        ]
      },
      {
        id: 'js-m3-t3',
        type: 'text',
        content: {
          en: 'Sometimes you need more control inside a loop. "break" is like an emergency exit — it stops everything. "continue" is like a "skip" button — it jumps straight to the next round of the loop.',
          id: 'Terkadang Anda membutuhkan kontrol lebih di dalam perulangan. "break" seperti pintu keluar darurat — ia menghentikan semuanya. "continue" seperti tombol "lewati" — ia langsung melompat ke putaran perulangan berikutnya.'
        }
      },
      {
        id: 'js-m3-c3',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'While powerful, overusing break and continue can sometimes make code harder to read. Use them when they clearly simplify your logic.',
          id: 'Meskipun kuat, penggunaan break dan continue yang berlebihan terkadang dapat membuat kode lebih sulit dibaca. Gunakan saat mereka benar-benar menyederhanakan logika Anda.'
        }
      },
      {
        id: 'js-m3-e3',
        type: 'editor',
        language: 'javascript',
        initialCode: `console.log("Skipping 3 using continue:");
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}

console.log("\\nStopping at 3 using break:");
for (let i = 1; i <= 5; i++) {
  if (i === 3) break;
  console.log(i);
}`
      },
      {
        id: 'js-m3-q3',
        type: 'quiz',
        question: { en: 'Which keyword is used to skip only the current iteration of a loop?', id: 'Kata kunci mana yang digunakan untuk melewatkan hanya iterasi saat ini dari sebuah perulangan?' },
        options: [
          { en: 'stop', id: 'stop' },
          { en: 'exit', id: 'exit' },
          { en: 'break', id: 'break' },
          { en: 'continue', id: 'continue' }
        ],
        correctAnswer: 3,
        explanation: {
          en: 'The continue statement terminates execution of the statements in the current iteration and continues with the next iteration.',
          id: 'Pernyataan continue menghentikan eksekusi pernyataan dalam iterasi saat ini dan berlanjut dengan iterasi berikutnya.'
        }
      }
    ]
  }
];
