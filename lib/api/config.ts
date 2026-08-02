const fallbackApiUrl = "http://localhost:8081/api/v1";

export const apiBaseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? fallbackApiUrl;

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, { ...init, next: { revalidate: 60 } });
  if (!response.ok) throw new Error(`CMI API request failed with ${response.status}`);
  return response.json() as Promise<T>;
}
