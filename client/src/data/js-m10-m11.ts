import type { Lesson } from './lessons';

export const JS_M10_M11_NEW: Lesson[] = [
  {
    id: 'js-async-code',
    topicId: 'js_n33',
    category: 'JavaScript',
    module: { number: 10, title: { en: 'Asynchronous JavaScript', id: 'JavaScript Asinkron' } },
    title: { en: 'Async Code Concepts', id: 'Konsep Kode Asinkron' },
    description: {
      en: 'Understand how JavaScript handles multiple tasks without blocking the main thread.',
      id: 'Pahami bagaimana JavaScript menangani banyak tugas tanpa memblokir thread utama.'
    },
    blocks: [
      {
        id: 'js-async-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Synchronous vs Asynchronous execution', id: 'Eksekusi Sinkron vs Asinkron' },
          { en: 'The Event Loop and Call Stack', id: 'Event Loop dan Call Stack' },
          { en: 'Non-blocking I/O operations', id: 'Operasi I/O non-blocking' }
        ]
      },
      {
        id: 'js-async-txt-1',
        type: 'text',
        content: {
          en: 'JavaScript is single-threaded, meaning it can only do one thing at a time. However, using the Event Loop, it can handle asynchronous operations like fetching data or timers without stopping the rest of the code.',
          id: 'JavaScript bersifat single-threaded, artinya hanya dapat melakukan satu hal pada satu waktu. Namun, menggunakan Event Loop, ia dapat menangani operasi asinkron seperti pengambilan data atau timer tanpa menghentikan sisa kode.'
        }
      },
      {
        id: 'js-async-callout',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Think of sync code like a queue at a grocery store, and async code like ordering food at a restaurant where you get a buzzer while you wait.',
          id: 'Bayangkan kode sinkron seperti antrean di toko kelontong, dan kode asinkron seperti memesan makanan di restoran di mana Anda mendapatkan buzzer saat menunggu.'
        }
      },
      {
        id: 'js-async-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `console.log("1. Start");

setTimeout(() => {
  console.log("2. Inside timeout (Async)");
}, 1000);

console.log("3. End");`
      },
      {
        id: 'js-async-quiz',
        type: 'quiz',
        question: {
          en: 'What mechanism allows JavaScript to perform non-blocking operations?',
          id: 'Mekanisme apa yang memungkinkan JavaScript melakukan operasi non-blocking?'
        },
        options: [
          { en: 'The Event Loop', id: 'Event Loop' },
          { en: 'Multi-threading', id: 'Multi-threading' },
          { en: 'Sync Engine', id: 'Sync Engine' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'The Event Loop is the secret behind JavaScript\'s asynchronous nature, allowing it to offload tasks to the browser APIs.',
          id: 'Event Loop adalah rahasia di balik sifat asinkron JavaScript, memungkinkannya melimpahkan tugas ke API browser.'
        }
      }
    ]
  },
  {
    id: 'js-promises',
    topicId: 'js_n34',
    category: 'JavaScript',
    module: { number: 10, title: { en: 'Asynchronous JavaScript', id: 'JavaScript Asinkron' } },
    title: { en: 'Promises', id: 'Promise' },
    description: {
      en: 'Learn how to handle future values using the Promise object.',
      id: 'Pelajari cara menangani nilai masa depan menggunakan objek Promise.'
    },
    blocks: [
      {
        id: 'js-promises-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'States: Pending, Fulfilled, Rejected', id: 'Status: Pending, Fulfilled, Rejected' },
          { en: 'Chaining with .then() and .catch()', id: 'Rantai dengan .then() dan .catch()' },
          { en: 'Promise.all() for parallel tasks', id: 'Promise.all() untuk tugas paralel' }
        ]
      },
      {
        id: 'js-promises-txt-1',
        type: 'text',
        content: {
          en: 'A Promise represents a value that may be available now, in the future, or never. It is a cleaner way to handle callbacks and avoid "callback hell".',
          id: 'Promise mewakili nilai yang mungkin tersedia sekarang, di masa depan, atau tidak pernah. Ini adalah cara yang lebih bersih untuk menangani callback dan menghindari "callback hell".'
        }
      },
      {
        id: 'js-promises-callout',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Always include a .catch() block to handle potential errors in your promise chains.',
          id: 'Selalu sertakan blok .catch() untuk menangani potensi kesalahan dalam rantai promise Anda.'
        }
      },
      {
        id: 'js-promises-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Operation successful!");
  } else {
    reject("Operation failed.");
  }
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error))
  .finally(() => console.log("Done."));`
      },
      {
        id: 'js-promises-quiz',
        type: 'quiz',
        question: {
          en: 'Which method is used to handle a successful Promise resolution?',
          id: 'Metode mana yang digunakan untuk menangani resolusi Promise yang berhasil?'
        },
        options: [
          { en: '.then()', id: '.then()' },
          { en: '.catch()', id: '.catch()' },
          { en: '.resolve()', id: '.resolve()' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'The .then() method is called when a promise is fulfilled (successful).',
          id: 'Metode .then() dipanggil ketika promise terpenuhi (berhasil).'
        }
      }
    ]
  },
  {
    id: 'js-async-await',
    topicId: 'js_n35',
    category: 'JavaScript',
    module: { number: 10, title: { en: 'Asynchronous JavaScript', id: 'JavaScript Asinkron' } },
    title: { en: 'Async/Await', id: 'Async/Await' },
    description: {
      en: 'Write asynchronous code that looks and behaves like synchronous code.',
      id: 'Tulis kode asinkron yang terlihat dan berperilaku seperti kode sinkron.'
    },
    blocks: [
      {
        id: 'js-async-await-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'Async functions return promises', id: 'Fungsi async mengembalikan promise' },
          { en: 'The await keyword pauses execution', id: 'Kata kunci await menghentikan sementara eksekusi' },
          { en: 'Error handling with try/catch', id: 'Penanganan kesalahan dengan try/catch' }
        ]
      },
      {
        id: 'js-async-await-txt-1',
        type: 'text',
        content: {
          en: 'Async/Await is syntactic sugar built on top of Promises. It makes asynchronous code much easier to read and maintain by allowing us to use try/catch blocks for errors.',
          id: 'Async/Await adalah syntactic sugar yang dibangun di atas Promise. Ini membuat kode asinkron jauh lebih mudah dibaca dan dipelihara dengan memungkinkan kita menggunakan blok try/catch untuk kesalahan.'
        }
      },
      {
        id: 'js-async-await-callout',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'You can only use the await keyword inside an async function (or at the top level of a module).',
          id: 'Anda hanya dapat menggunakan kata kunci await di dalam fungsi async (atau di tingkat atas modul).'
        }
      },
      {
        id: 'js-async-await-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `async function fetchData() {
  try {
    console.log("Fetching...");
    const result = await new Promise(resolve => 
      setTimeout(() => resolve("Data received!"), 1000)
    );
    console.log(result);
  } catch (error) {
    console.error("Error:", error);
  }
}

fetchData();`
      },
      {
        id: 'js-async-await-quiz',
        type: 'quiz',
        question: {
          en: 'What happens to the execution of an async function when it hits an await?',
          id: 'Apa yang terjadi pada eksekusi fungsi async ketika mencapai await?'
        },
        options: [
          { en: 'It pauses until the promise resolves', id: 'Ia berhenti sejenak hingga promise selesai' },
          { en: 'It stops the entire browser', id: 'Ia menghentikan seluruh browser' },
          { en: 'It skips to the next line immediately', id: 'Ia segera melompat ke baris berikutnya' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'The await keyword pauses the execution of the async function until the promise is settled.',
          id: 'Kata kunci await menghentikan sementara eksekusi fungsi async sampai promise diselesaikan.'
        }
      }
    ]
  },
  {
    id: 'js-fetching-data',
    topicId: 'js_n36',
    category: 'JavaScript',
    module: { number: 11, title: { en: 'Working with APIs', id: 'Bekerja dengan API' } },
    title: { en: 'Fetching Data', id: 'Mengambil Data' },
    description: {
      en: 'Learn how to use the Fetch API to request data from servers.',
      id: 'Pelajari cara menggunakan Fetch API untuk meminta data dari server.'
    },
    blocks: [
      {
        id: 'js-fetch-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'The fetch() function', id: 'Fungsi fetch()' },
          { en: 'Handling Response objects', id: 'Menangani objek Response' },
          { en: 'JSON conversion with .json()', id: 'Konversi JSON dengan .json()' }
        ]
      },
      {
        id: 'js-fetch-txt-1',
        type: 'text',
        content: {
          en: 'The Fetch API provides an interface for fetching resources across the network. It returns a Promise that resolves to the Response object representing the response to the request.',
          id: 'Fetch API menyediakan antarmuka untuk mengambil sumber daya di seluruh jaringan. Ia mengembalikan Promise yang diselesaikan ke objek Response yang mewakili respons terhadap permintaan tersebut.'
        }
      },
      {
        id: 'js-fetch-callout',
        type: 'callout',
        variant: 'warning',
        content: {
          en: 'Fetch only rejects on network errors. You must check response.ok for HTTP errors like 404 or 500.',
          id: 'Fetch hanya menolak pada kesalahan jaringan. Anda harus memeriksa response.ok untuk kesalahan HTTP seperti 404 atau 500.'
        }
      },
      {
        id: 'js-fetch-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `async function getRandomUser() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    if (!response.ok) throw new Error("Failed to fetch");
    
    const user = await response.json();
    console.log("User name:", user.name);
  } catch (error) {
    console.error("Fetch error:", error.message);
  }
}

getRandomUser();`
      },
      {
        id: 'js-fetch-quiz',
        type: 'quiz',
        question: {
          en: 'What does the fetch() function return?',
          id: 'Apa yang dikembalikan oleh fungsi fetch()?'
        },
        options: [
          { en: 'A Promise', id: 'Sebuah Promise' },
          { en: 'The data itself', id: 'Data itu sendiri' },
          { en: 'A string', id: 'Sebuah string' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'fetch() returns a Promise that resolves to a Response object.',
          id: 'fetch() mengembalikan Promise yang diselesaikan menjadi objek Response.'
        }
      }
    ]
  },
  {
    id: 'js-json-data',
    topicId: 'js_n37',
    category: 'JavaScript',
    module: { number: 11, title: { en: 'Working with APIs', id: 'Bekerja dengan API' } },
    title: { en: 'JSON Data', id: 'Data JSON' },
    description: {
      en: 'Understand JSON format and how to parse and stringify data.',
      id: 'Pahami format JSON dan cara melakukan parse dan stringify data.'
    },
    blocks: [
      {
        id: 'js-json-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'JSON stands for JavaScript Object Notation', id: 'JSON adalah singkatan dari JavaScript Object Notation' },
          { en: 'JSON.parse() vs JSON.stringify()', id: 'JSON.parse() vs JSON.stringify()' },
          { en: 'Strict data format rules', id: 'Aturan format data yang ketat' }
        ]
      },
      {
        id: 'js-json-txt-1',
        type: 'text',
        content: {
          en: 'JSON is a lightweight data-interchange format. It is easy for humans to read and write and easy for machines to parse and generate. Most modern APIs use JSON.',
          id: 'JSON adalah format pertukaran data yang ringan. Mudah bagi manusia untuk membaca dan menulis dan mudah bagi mesin untuk mengurai dan menghasilkan. Sebagian besar API modern menggunakan JSON.'
        }
      },
      {
        id: 'js-json-callout',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Use JSON.stringify() to send data to a server and JSON.parse() to convert strings back into JS objects.',
          id: 'Gunakan JSON.stringify() untuk mengirim data ke server dan JSON.parse() untuk mengubah string kembali menjadi objek JS.'
        }
      },
      {
        id: 'js-json-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `const user = {
  id: 1,
  name: "Budi",
  hobbies: ["coding", "gaming"]
};

// Convert object to JSON string
const jsonString = JSON.stringify(user);
console.log("JSON String:", jsonString);

// Convert JSON string back to object
const parsedObj = JSON.parse(jsonString);
console.log("Parsed Object name:", parsedObj.name);`
      },
      {
        id: 'js-json-quiz',
        type: 'quiz',
        question: {
          en: 'Which method converts a JavaScript object into a JSON string?',
          id: 'Metode mana yang mengubah objek JavaScript menjadi string JSON?'
        },
        options: [
          { en: 'JSON.stringify()', id: 'JSON.stringify()' },
          { en: 'JSON.parse()', id: 'JSON.parse()' },
          { en: 'JSON.toObject()', id: 'JSON.toObject()' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'JSON.stringify() "stringifies" an object into a JSON-formatted string.',
          id: 'JSON.stringify() mengubah objek menjadi string berformat JSON.'
        }
      }
    ]
  },
  {
    id: 'js-error-handling',
    topicId: 'js_n38',
    category: 'JavaScript',
    module: { number: 11, title: { en: 'Working with APIs', id: 'Bekerja dengan API' } },
    title: { en: 'Error Handling', id: 'Penanganan Kesalahan' },
    description: {
      en: 'Robustly handle errors in your code using try/catch and custom errors.',
      id: 'Tangani kesalahan dalam kode Anda secara kuat menggunakan try/catch dan kesalahan kustom.'
    },
    blocks: [
      {
        id: 'js-errors-kc',
        type: 'key-concepts',
        concepts: [
          { en: 'try, catch, and finally blocks', id: 'Blok try, catch, dan finally' },
          { en: 'Throwing custom errors', id: 'Melempar kesalahan kustom' },
          { en: 'Handling async errors', id: 'Menangani kesalahan asinkron' }
        ]
      },
      {
        id: 'js-errors-txt-1',
        type: 'text',
        content: {
          en: 'Errors are inevitable in programming. JavaScript provides the try/catch statement to handle these errors gracefully instead of crashing the entire script.',
          id: 'Kesalahan tidak bisa dihindari dalam pemrograman. JavaScript menyediakan pernyataan try/catch untuk menangani kesalahan ini dengan anggun daripada merusak seluruh skrip.'
        }
      },
      {
        id: 'js-errors-callout',
        type: 'callout',
        variant: 'mistake',
        content: {
          en: 'Don\'t leave catch blocks empty. At least log the error so you know what went wrong.',
          id: 'Jangan biarkan blok catch kosong. Setidaknya catat kesalahannya sehingga Anda tahu apa yang salah.'
        }
      },
      {
        id: 'js-errors-editor',
        type: 'editor',
        language: 'javascript',
        initialCode: `function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero!");
  }
  return a / b;
}

try {
  const result = divide(10, 0);
  console.log(result);
} catch (error) {
  console.error("Caught error:", error.message);
} finally {
  console.log("Cleanup operations here.");
}`
      },
      {
        id: 'js-errors-quiz',
        type: 'quiz',
        question: {
          en: 'Which block of code always runs, regardless of whether an error occurred?',
          id: 'Blok kode mana yang selalu berjalan, terlepas dari apakah terjadi kesalahan?'
        },
        options: [
          { en: 'finally', id: 'finally' },
          { en: 'catch', id: 'catch' },
          { en: 'try', id: 'try' }
        ],
        correctAnswer: 0,
        explanation: {
          en: 'The finally block executes regardless of the try/catch outcome.',
          id: 'Blok finally dieksekusi terlepas dari hasil try/catch.'
        }
      }
    ]
  }
];
