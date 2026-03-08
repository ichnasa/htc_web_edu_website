export type BlockType = 'text' | 'callout' | 'editor' | 'quiz' | 'heading';

export interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
}

export interface HeadingBlock extends BaseBlock {
  type: 'heading';
  level: 2 | 3;
  content: string;
}

export interface CalloutBlock extends BaseBlock {
  type: 'callout';
  variant: 'tip' | 'warning' | 'note' | 'best-practice';
  content: string;
}

export interface EditorBlock extends BaseBlock {
  type: 'editor';
  language: 'html' | 'css' | 'javascript';
  initialCode: string;
  previewTemplate?: string; // Used to wrap the code for preview if needed
}

export interface QuizBlock extends BaseBlock {
  type: 'quiz';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export type LessonBlock = TextBlock | HeadingBlock | CalloutBlock | EditorBlock | QuizBlock;

export interface Lesson {
  id: string;
  topicId: string;
  category: 'HTML' | 'CSS' | 'JavaScript';
  title: string;
  description: string;
  blocks: LessonBlock[];
}

export const LESSONS: Lesson[] = [
  {
    id: 'html-document-structure',
    topicId: 'html_intro',
    category: 'HTML',
    title: 'Document Structure',
    description: 'Learn the fundamental building blocks of every web page.',
    blocks: [
      {
        id: 'h1',
        type: 'heading',
        level: 2,
        content: 'The Skeleton of the Web'
      },
      {
        id: 't1',
        type: 'text',
        content: 'Every HTML document requires a specific structure to be valid and properly understood by web browsers. Think of it like a letter that needs a greeting, a body, and a signature.'
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'note',
        content: 'The <!DOCTYPE html> declaration tells the browser that this is an HTML5 document. It prevents the browser from entering "quirks mode".'
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'html',
        initialCode: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Welcome to WebDev!</h1>\n    <p>This is my first paragraph.</p>\n  </body>\n</html>'
      },
      {
        id: 't2',
        type: 'text',
        content: 'Try modifying the text inside the <h1> or <p> tags in the editor above. You will see the preview update instantly!'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: 'Which HTML tag contains the visible content of the webpage?',
        options: ['<head>', '<body>', '<html>', '<content>'],
        correctAnswer: 1,
        explanation: 'The <body> tag is the container for all the visible contents of an HTML document, such as text, images, and links.'
      }
    ]
  },
  {
    id: 'css-selectors',
    topicId: 'css_selectors',
    category: 'CSS',
    title: 'CSS Selectors',
    description: 'Target HTML elements with precision.',
    blocks: [
      {
        id: 'h1',
        type: 'heading',
        level: 2,
        content: 'Targeting Elements'
      },
      {
        id: 't1',
        type: 'text',
        content: 'CSS selectors are used to "find" (or select) the HTML elements you want to style. You can select elements by their tag name, class, id, or relationship.'
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'tip',
        content: 'Use classes (.classname) when you want to style multiple elements the same way, and IDs (#idname) for unique elements.'
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'css',
        initialCode: '/* Change the background color below */\n.card {\n  background-color: #f7f6f3;\n  padding: 20px;\n  border-radius: 8px;\n}\n\n#special-title {\n  color: #264de4;\n}',
        previewTemplate: '<div class="card"><h1 id="special-title">Hello CSS</h1><p>This is a card.</p></div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: 'Which symbol is used to target a CSS class?',
        options: ['#', '.', '*', '&'],
        correctAnswer: 1,
        explanation: 'The dot (.) is used as a class selector in CSS. For example, .container targets all elements with class="container".'
      }
    ]
  },
  {
    id: 'js-variables',
    topicId: 'js_vars',
    category: 'JavaScript',
    title: 'Variables & State',
    description: 'Store and manipulate data in the browser.',
    blocks: [
      {
        id: 'h1',
        type: 'heading',
        level: 2,
        content: 'Remembering Information'
      },
      {
        id: 't1',
        type: 'text',
        content: 'Variables are containers for storing data values. In modern JavaScript, we use let to declare variables that can change, and const for variables that should remain constant.'
      },
      {
        id: 'c1',
        type: 'callout',
        variant: 'best-practice',
        content: 'Always default to using const. Only switch to let when you know the value needs to be reassigned later.'
      },
      {
        id: 'e1',
        type: 'editor',
        language: 'javascript',
        initialCode: 'const greeting = "Hello, JavaScript!";\nlet clickCount = 0;\n\ndocument.getElementById("btn").onclick = () => {\n  clickCount++;\n  document.getElementById("output").innerText = \n    `${greeting} Clicks: ${clickCount}`;\n};',
        previewTemplate: '<div style="font-family: sans-serif;"><button id="btn" style="padding: 8px 16px; border-radius: 4px; background: #c9a000; border: none; cursor: pointer; font-weight: bold;">Click Me</button><p id="output" style="margin-top: 16px;">Waiting...</p></div>'
      },
      {
        id: 'q1',
        type: 'quiz',
        question: 'Which keyword should you use for a variable whose value will NEVER change?',
        options: ['let', 'var', 'const', 'static'],
        correctAnswer: 2,
        explanation: 'The const keyword is used to declare variables whose reference cannot be modified after initialization.'
      }
    ]
  }
];
