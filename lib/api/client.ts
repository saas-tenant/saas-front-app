// const API_URL = process.env.NEXT_PUBLIC_API_URL;
const API_URL = "/api/v1/";

export async function customFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  console.log({ url });
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
