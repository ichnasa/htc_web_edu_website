/**
 * Simple utility to generate and persist a mock userId
 * using localStorage.
 */
export function getUserId(): string {
  if (typeof window === "undefined") return "";
  
  let id = localStorage.getItem("webdevlearn_user_id");
  if (!id) {
    id = crypto.randomUUID 
      ? crypto.randomUUID() 
      : Math.random().toString(36).substring(2, 15);
    localStorage.setItem("webdevlearn_user_id", id);
  }
  return id;
}
