import type React from 'react';
import { Sprout, FileCode, GraduationCap, Palette, Award, Zap, Rocket, Globe, Trophy } from 'lucide-react';
import { useProgress } from './use-progress';
import { useI18n, BiText } from '@/lib/i18n';

export interface Achievement {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: BiText;
  description: BiText;
  earned: boolean;
}

export function useAchievements() {
  const { data: progress = [] } = useProgress();
  const { lang } = useI18n();

  const completedTopicIds = progress.map(p => p.topicId);

  const checkGacha = (category: string) => {
    return localStorage.getItem(`webdevlearn_gacha_${category}`) !== null;
  };

  const achievements: Achievement[] = [
    {
      id: 'first-step',
      icon: Sprout,
      title: { en: 'First Step', id: 'Langkah Pertama' },
      description: { en: 'Complete your first lesson', id: 'Selesaikan pelajaran pertama kamu' },
      earned: completedTopicIds.length >= 1
    },
    {
      id: 'html-starter',
      icon: FileCode,
      title: { en: 'HTML Starter', id: 'Pemula HTML' },
      description: { en: 'Complete 3 HTML lessons', id: 'Selesaikan 3 pelajaran HTML' },
      earned: completedTopicIds.filter(id => id.startsWith('html')).length >= 3
    },
    {
      id: 'html-graduate',
      icon: GraduationCap,
      title: { en: 'HTML Graduate', id: 'Lulusan HTML' },
      description: { en: 'Complete all HTML lessons', id: 'Selesaikan semua pelajaran HTML' },
      earned: completedTopicIds.filter(id => id.startsWith('html')).length >= 12
    },
    {
      id: 'css-artist',
      icon: Palette,
      title: { en: 'CSS Artist', id: 'Seniman CSS' },
      description: { en: 'Complete 3 CSS lessons', id: 'Selesaikan 3 pelajaran CSS' },
      earned: completedTopicIds.filter(id => id.startsWith('css')).length >= 3
    },
    {
      id: 'css-graduate',
      icon: Award,
      title: { en: 'CSS Graduate', id: 'Lulusan CSS' },
      description: { en: 'Complete all CSS lessons', id: 'Selesaikan semua pelajaran CSS' },
      earned: completedTopicIds.filter(id => id.startsWith('css')).length >= 9
    },
    {
      id: 'js-coder',
      icon: Zap,
      title: { en: 'JS Coder', id: 'Pemrogram JS' },
      description: { en: 'Complete 3 JS lessons', id: 'Selesaikan 3 pelajaran JS' },
      earned: completedTopicIds.filter(id => id.startsWith('js')).length >= 3
    },
    {
      id: 'js-graduate',
      icon: Rocket,
      title: { en: 'JS Graduate', id: 'Lulusan JS' },
      description: { en: 'Complete all JS lessons', id: 'Selesaikan semua pelajaran JS' },
      earned: completedTopicIds.filter(id => id.startsWith('js')).length >= 9
    },
    {
      id: 'trilingual',
      icon: Globe,
      title: { en: 'Trilingual', id: 'Trilingual' },
      description: { en: 'Complete at least 1 lesson in all categories', id: 'Selesaikan minimal 1 pelajaran di semua kategori' },
      earned: ['html', 'css', 'js'].every(cat => completedTopicIds.some(id => id.startsWith(cat)))
    },
    {
      id: 'final-builder',
      icon: Trophy,
      title: { en: 'Final Builder', id: 'Pembangun Akhir' },
      description: { en: 'Complete at least one final project', id: 'Selesaikan minimal satu proyek akhir' },
      earned: checkGacha('HTML') || checkGacha('CSS') || checkGacha('JavaScript')
    }
  ];

  return { achievements };
}
