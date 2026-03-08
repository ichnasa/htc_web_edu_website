import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { getUserId } from "@/lib/user";

// Define the exact schemas expected from the backend
const userProgressSchema = z.object({
  id: z.number(),
  userId: z.string(),
  topicId: z.string(),
  completedAt: z.coerce.date().nullable().optional(),
});

const progressListSchema = z.array(userProgressSchema);

// Fake API endpoints object mimicking the shared/routes structure
const api = {
  progress: {
    list: { path: '/api/progress/:userId' },
    create: { path: '/api/progress' }
  }
};

export function useProgress() {
  const userId = getUserId();
  
  return useQuery({
    queryKey: [api.progress.list.path, userId],
    queryFn: async () => {
      // Allow it to fail gracefully if the backend isn't ready
      const res = await fetch(`/api/progress/${userId}`);
      if (!res.ok) {
        if (res.status === 404) return [];
        throw new Error('Failed to fetch progress');
      }
      const data = await res.json();
      try {
        return progressListSchema.parse(data);
      } catch (err) {
        console.error("Zod validation error on progress list:", err);
        return [];
      }
    },
  });
}

export function useMarkComplete() {
  const queryClient = useQueryClient();
  const userId = getUserId();

  return useMutation({
    mutationFn: async (topicId: string) => {
      const res = await fetch(api.progress.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, topicId }),
      });
      
      if (!res.ok) {
        throw new Error("Failed to mark topic as complete");
      }
      return await res.json();
    },
    onSuccess: () => {
      // Invalidate to refresh the checkmarks
      queryClient.invalidateQueries({ queryKey: [api.progress.list.path, userId] });
    },
  });
}
