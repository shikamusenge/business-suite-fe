// lib/server.ts

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1"

// A helper function to fetch from backend
export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {Authorization: `Bearer ${localStorage.getItem("token")}`}),
    },
    credentials: "include", // if you're using cookies/session auth
  })

  if (!res.ok) {
    const message = await res.text()
    throw new Error(message || "API request failed")
  }

  if(res.headers.get('content-type')==='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet '){
    return res as T
  }
  return res.json() as T
}
