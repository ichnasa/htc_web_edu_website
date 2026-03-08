import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const STORAGE_KEY = 'webdevlearn_progress';
const QUERY_KEY = ['progress'];

function loadProgress(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveProgress(ids: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function useProgress() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => loadProgress().map(topicId => ({ topicId })),
    staleTime: Infinity,
  });
}

export function useMarkComplete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (topicId: string) => {
      const current = loadProgress();
      if (!current.includes(topicId)) {
        saveProgress([...current, topicId]);
      }
      return { topicId };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}
