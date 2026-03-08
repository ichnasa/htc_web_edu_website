import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Play, Code, Palette, Zap } from 'lucide-react';
import { LESSONS } from '@/data/lessons';

export default function Home() {
  const firstLessonId = LESSONS[0]?.id;

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-2xl mx-auto text-center px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 mb-8"
      >
        <Zap className="w-10 h-10 text-primary-foreground" fill="currentColor" />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6"
      >
        Learn Web Development <br/>
        <span className="text-muted-foreground">The Interactive Way</span>
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl"
      >
        Master HTML, CSS, and JavaScript through beautiful, bite-sized lessons with built-in live code editors and quizzes.
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-12"
      >
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex flex-col items-center text-center">
          <Code className="w-6 h-6 text-[#e44d26] mb-3" />
          <h3 className="font-semibold mb-1">Structure</h3>
          <p className="text-sm text-muted-foreground">Semantic HTML5</p>
        </div>
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex flex-col items-center text-center">
          <Palette className="w-6 h-6 text-[#264de4] mb-3" />
          <h3 className="font-semibold mb-1">Styling</h3>
          <p className="text-sm text-muted-foreground">Modern CSS3</p>
        </div>
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex flex-col items-center text-center">
          <Zap className="w-6 h-6 text-[#c9a000] mb-3" />
          <h3 className="font-semibold mb-1">Interactivity</h3>
          <p className="text-sm text-muted-foreground">JavaScript ES6+</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Link 
          href={firstLessonId ? `/lesson/${firstLessonId}` : '/'}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 active:translate-y-0"
        >
          <Play className="w-5 h-5" fill="currentColor" />
          Start Learning Now
        </Link>
      </motion.div>
    </div>
  );
}
