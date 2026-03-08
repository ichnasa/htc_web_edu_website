import React, { createContext, useContext, useState, useEffect } from 'react';

export type Lang = 'en' | 'id';

interface I18nContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const I18nContext = createContext<I18nContextType>({ lang: 'en', setLang: () => {} });

export function useI18n() {
  return useContext(I18nContext);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem('webdevlearn_lang') as Lang) || 'en';
  });

  const setLang = (l: Lang) => {
    localStorage.setItem('webdevlearn_lang', l);
    setLangState(l);
  };

  return React.createElement(I18nContext.Provider, { value: { lang, setLang } }, children);
}

export type BiText = { en: string; id: string };

export function t(text: BiText, lang: Lang): string {
  return text[lang];
}

export const UI = {
  appName: { en: 'WebDevLearn', id: 'WebDevLearn' },
  yourProgress: { en: 'Your Progress', id: 'Progres Kamu' },
  startLearning: { en: 'Start Learning Now', id: 'Mulai Belajar Sekarang' },
  heroTitle: { en: 'Learn Web Development', id: 'Pelajari Pengembangan Web' },
  heroSubtitle: { en: 'The Interactive Way', id: 'Dengan Cara Interaktif' },
  heroDesc: {
    en: 'Master HTML, CSS, and JavaScript through beautiful, bite-sized lessons with built-in live code editors and quizzes.',
    id: 'Kuasai HTML, CSS, dan JavaScript melalui pelajaran singkat yang menarik dengan editor kode langsung dan kuis bawaan.'
  },
  structureLabel: { en: 'Structure', id: 'Struktur' },
  structureDesc: { en: 'Semantic HTML5', id: 'HTML5 Semantik' },
  stylingLabel: { en: 'Styling', id: 'Gaya' },
  stylingDesc: { en: 'Modern CSS3', id: 'CSS3 Modern' },
  interactivityLabel: { en: 'Interactivity', id: 'Interaktivitas' },
  interactivityDesc: { en: 'JavaScript ES6+', id: 'JavaScript ES6+' },
  lessonNotFound: { en: 'Lesson not found', id: 'Pelajaran tidak ditemukan' },
  returnHome: { en: 'Return Home', id: 'Kembali ke Beranda' },
  previous: { en: 'Previous', id: 'Sebelumnya' },
  next: { en: 'Next', id: 'Berikutnya' },
  courseComplete: { en: 'Course Complete!', id: 'Kursus Selesai!' },
  knowledgeCheck: { en: 'Knowledge Check', id: 'Uji Pengetahuan' },
  completed: { en: 'Completed', id: 'Selesai' },
  checkAnswer: { en: 'Check Answer', id: 'Cek Jawaban' },
  correct: { en: 'Correct!', id: 'Benar!' },
  notRight: { en: 'Not quite right.', id: 'Belum tepat.' },
  tryAgain: { en: 'Try again', id: 'Coba lagi' },
  copy: { en: 'Copy', id: 'Salin' },
  reset: { en: 'Reset', id: 'Atur Ulang' },
  copied: { en: 'Copied!', id: 'Disalin!' },
  liveOutput: { en: 'Live Output', id: 'Hasil Langsung' },
  language: { en: 'Language', id: 'Bahasa' },
};
