import type { Lesson } from './lessons';

export const CSS_M2_NEW: Lesson[] = [
  {
    id: 'css-font-size-weight',
    topicId: 'css_n05',
    category: 'CSS',
    module: { number: 2, title: { en: 'Typography', id: 'Tipografi' } },
    title: { en: 'Font Size & Weight', id: 'Ukuran & Ketebalan Font' },
    description: {
      en: 'Master how to control the size and thickness of your text to create clear hierarchy.',
      id: 'Kuasai cara mengontrol ukuran dan ketebalan teks Anda untuk membuat hierarki yang jelas.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'font-size sets the text size in px, em, or rem', id: 'font-size menetapkan ukuran teks dalam px, em, atau rem' },
          { en: 'font-weight controls thickness from 100 to 900', id: 'font-weight mengontrol ketebalan dari 100 hingga 900' },
          { en: 'Use rem for accessible, scalable font sizes', id: 'Gunakan rem untuk ukuran font yang aksesibel dan skalabel' },
          { en: 'Standard weights: normal (400) and bold (700)', id: 'Ketebalan standar: normal (400) dan bold (700)' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Typography is the art of arranging type. In CSS, the font-size property determines how large text appears. While pixels (px) are fixed, relative units like rem are better for accessibility because they scale with the user\'s browser settings.',
          id: 'Tipografi adalah seni menyusun huruf. Di CSS, properti font-size menentukan seberapa besar teks muncul. Meskipun piksel (px) bersifat tetap, unit relatif seperti rem lebih baik untuk aksesibilitas karena mereka berskala dengan pengaturan browser pengguna.'
        }
      },
      {
        id: 't2',
        type: 'text',
        content: {
          en: 'The font-weight property defines the thickness of the characters. You can use keywords like "bold" or numeric values where 400 is normal and 700 is bold.',
          id: 'Properti font-weight mendefinisikan ketebalan karakter. Anda dapat menggunakan kata kunci seperti "bold" atau nilai numerik di mana 400 adalah normal dan 700 adalah tebal.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: {
          en: 'Always use rem units for font sizes to ensure your website remains readable for users who zoom in or have custom font settings.',
          id: 'Selalu gunakan unit rem untuk ukuran font guna memastikan situs web Anda tetap terbaca bagi pengguna yang melakukan zoom atau memiliki pengaturan font khusus.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.headline {\n  font-size: 2.5rem;\n  font-weight: 800;\n}\n\n.subheading {\n  font-size: 1.25rem;\n  font-weight: 300;\n  color: #666;\n}',
        previewTemplate: '<h1 class="headline">Breaking News</h1>\n<p class="subheading">Typography makes the web beautiful and readable.</p>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which numeric value represents a standard bold font weight?', id: 'Nilai numerik mana yang mewakili ketebalan font bold standar?' },
        options: [
          { en: '100', id: '100' },
          { en: '400', id: '400' },
          { en: '700', id: '700' },
          { en: '900', id: '900' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'The numeric value 700 is the standard equivalent for the keyword "bold".',
          id: 'Nilai numerik 700 adalah padanan standar untuk kata kunci "bold".'
        }
      }
    ]
  },
  {
    id: 'css-line-height',
    topicId: 'css_n06',
    category: 'CSS',
    module: { number: 2, title: { en: 'Typography', id: 'Tipografi' } },
    title: { en: 'Line Height & Spacing', id: 'Tinggi Baris & Spasi' },
    description: {
      en: 'Improve readability by adjusting the space between lines, letters, and words.',
      id: 'Tingkatkan keterbacaan dengan menyesuaikan spasi antar baris, huruf, dan kata.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'line-height sets the vertical space between lines', id: 'line-height menetapkan spasi vertikal antar baris' },
          { en: 'letter-spacing adjusts the distance between characters', id: 'letter-spacing menyesuaikan jarak antar karakter' },
          { en: 'word-spacing changes the gaps between words', id: 'word-spacing mengubah celah antar kata' },
          { en: 'A line-height of 1.5 is ideal for body text', id: 'line-height 1,5 ideal untuk teks utama' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'Readable text needs breathing room. The line-height property controls the vertical spacing between lines of text. A common best practice is using a unitless value like 1.5, which multiplies the current font size.',
          id: 'Teks yang mudah dibaca membutuhkan ruang bernapas. Properti line-height mengontrol spasi vertikal antar baris teks. Praktik terbaik yang umum adalah menggunakan nilai tanpa satuan seperti 1,5, yang mengalikan ukuran font saat ini.'
        }
      },
      {
        id: 't2',
        type: 'text',
        content: {
          en: 'You can also use letter-spacing (often called "tracking") to tighten or loosen headings, and word-spacing to adjust the flow of your paragraphs.',
          id: 'Anda juga dapat menggunakan letter-spacing (sering disebut "tracking") untuk merapatkan atau merenggangkan judul, dan word-spacing untuk menyesuaikan alur paragraf Anda.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'note',
        content: {
          en: 'Avoid lines that are too tight. If line-height is too small, letters from different lines may overlap, making it very hard to read.',
          id: 'Hindari baris yang terlalu rapat. Jika line-height terlalu kecil, huruf dari baris yang berbeda dapat tumpang tindih, membuatnya sangat sulit dibaca.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: 'p {\n  line-height: 1.6;\n  letter-spacing: 0.5px;\n  word-spacing: 2px;\n}\n\nh2 {\n  letter-spacing: -1px;\n}',
        previewTemplate: '<h2>Dense Heading</h2>\n<p>This paragraph has generous line height and spacing, making it much easier for the human eye to track along the lines as they read through the content.</p>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'What is a recommended unitless line-height for body text readability?', id: 'Berapa line-height tanpa satuan yang direkomendasikan untuk keterbacaan teks utama?' },
        options: [
          { en: '1.0', id: '1.0' },
          { en: '1.2', id: '1.2' },
          { en: '1.5', id: '1.5' },
          { en: '3.0', id: '3.0' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'A line-height between 1.4 and 1.6 is generally considered ideal for reading long blocks of text.',
          id: 'Line-height antara 1,4 dan 1,6 umumnya dianggap ideal untuk membaca blok teks yang panjang.'
        }
      }
    ]
  },
  {
    id: 'css-text-alignment',
    topicId: 'css_n07',
    category: 'CSS',
    module: { number: 2, title: { en: 'Typography', id: 'Tipografi' } },
    title: { en: 'Text Alignment', id: 'Perataan Teks' },
    description: {
      en: 'Learn how to align text horizontally and control paragraph indentation.',
      id: 'Pelajari cara meratakan teks secara horizontal dan mengontrol indentasi paragraf.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'text-align: left, right, center, or justify', id: 'text-align: left, right, center, atau justify' },
          { en: 'text-indent shifts the first line of a paragraph', id: 'text-indent menggeser baris pertama paragraf' },
          { en: 'direction: ltr or rtl for different languages', id: 'direction: ltr atau rtl untuk bahasa yang berbeda' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'The text-align property determines how text is distributed within its container. While "left" is the default for most languages, "center" is popular for headings, and "justify" spreads text evenly across the full width.',
          id: 'Properti text-align menentukan bagaimana teks didistribusikan di dalam kontainernya. Meskipun "left" adalah default untuk sebagian besar bahasa, "center" populer untuk judul, dan "justify" menyebarkan teks secara merata di seluruh lebar.'
        }
      },
      {
        id: 't2',
        type: 'text',
        content: {
          en: 'You can also use text-indent to create a traditional look where the first line of every paragraph is pushed inward.',
          id: 'Anda juga dapat menggunakan text-indent untuk membuat tampilan tradisional di mana baris pertama setiap paragraf didorong ke dalam.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'best-practice',
        content: {
          en: 'Be careful with text-align: justify. On small screens, it can create "rivers of white space" that make the text harder to read.',
          id: 'Berhati-hatilah dengan text-align: justify. Pada layar kecil, ini dapat menciptakan "sungai ruang putih" yang membuat teks lebih sulit dibaca.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.center-text {\n  text-align: center;\n}\n\n.indented-p {\n  text-align: justify;\n  text-indent: 30px;\n}',
        previewTemplate: '<h2 class="center-text">Centered Title</h2>\n<p class="indented-p">This paragraph is justified and has its first line indented. This style is often seen in printed books and newspapers to clearly mark the start of a new thought.</p>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which property is used to indent the first line of a paragraph?', id: 'Properti mana yang digunakan untuk mengindentasi baris pertama paragraf?' },
        options: [
          { en: 'margin-left', id: 'margin-left' },
          { en: 'text-align', id: 'text-align' },
          { en: 'text-indent', id: 'text-indent' },
          { en: 'padding-left', id: 'padding-left' }
        ],
        correctAnswer: 2,
        explanation: {
          en: 'text-indent specifically targets the first line of a block of text.',
          id: 'text-indent secara khusus menargetkan baris pertama dari sebuah blok teks.'
        }
      }
    ]
  },
  {
    id: 'css-text-decoration',
    topicId: 'css_n08',
    category: 'CSS',
    module: { number: 2, title: { en: 'Typography', id: 'Tipografi' } },
    title: { en: 'Text Decoration & Transform', id: 'Dekorasi & Transformasi Teks' },
    description: {
      en: 'Add stylistic lines to text and control capitalization with CSS.',
      id: 'Tambahkan garis gaya ke teks dan kontrol kapitalisasi dengan CSS.'
    },
    blocks: [
      {
        id: 'kc1',
        type: 'key-concepts',
        concepts: [
          { en: 'text-decoration: underline, line-through, none', id: 'text-decoration: underline, line-through, none' },
          { en: 'text-transform: uppercase, lowercase, capitalize', id: 'text-transform: uppercase, lowercase, capitalize' },
          { en: 'Remove link underlines with text-decoration: none', id: 'Hapus garis bawah tautan dengan text-decoration: none' }
        ]
      },
      {
        id: 't1',
        type: 'text',
        content: {
          en: 'CSS allows you to add lines over, under, or through your text. This is most commonly used to underline links or strike through completed items in a list. You can even change the color and style of these lines.',
          id: 'CSS memungkinkan Anda menambahkan garis di atas, di bawah, atau melalui teks Anda. Ini paling sering digunakan untuk menggarisbawahi tautan atau mencoret item yang sudah selesai dalam daftar. Anda bahkan dapat mengubah warna dan gaya garis-garis ini.'
        }
      },
      {
        id: 't2',
        type: 'text',
        content: {
          en: 'The text-transform property is powerful for consistency. It can force text to be all CAPS, all lowercase, or capitalize the first letter of every word, regardless of how it was typed in HTML.',
          id: 'Properti text-transform sangat kuat untuk konsistensi. Ini dapat memaksa teks menjadi semua HURUF BESAR, semua huruf kecil, atau mengkapitalisasi huruf pertama setiap kata, terlepas dari bagaimana itu diketik di HTML.'
        }
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'mistake',
        content: {
          en: 'Avoid using underlines for anything except links. Users expect underlined text to be clickable, so underlining regular text can be confusing.',
          id: 'Hindari menggunakan garis bawah untuk apa pun kecuali tautan. Pengguna mengharapkan teks bergaris bawah dapat diklik, jadi menggarisbawahi teks biasa bisa membingungkan.'
        }
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '.discount {\n  text-decoration: line-through;\n  color: red;\n}\n\n.shout {\n  text-transform: uppercase;\n  font-weight: bold;\n}\n\na {\n  text-decoration: none;\n}\n\na:hover {\n  text-decoration: underline;\n}',
        previewTemplate: '<p class="shout">Big Sale!</p>\n<p>Was <span class="discount">$100</span>, now only $50!</p>\n<a href="#">Click here for more info</a>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: { en: 'Which text-transform value will capitalize the first letter of every word?', id: 'Nilai text-transform mana yang akan mengkapitalisasi huruf pertama setiap kata?' },
        options: [
          { en: 'uppercase', id: 'uppercase' },
          { en: 'capitalize', id: 'capitalize' },
          { en: 'sentence-case', id: 'sentence-case' },
          { en: 'first-letter', id: 'first-letter' }
        ],
        correctAnswer: 1,
        explanation: {
          en: 'capitalize makes the first character of each word uppercase.',
          id: 'capitalize membuat karakter pertama dari setiap kata menjadi huruf besar.'
        }
      }
    ]
  }
];
