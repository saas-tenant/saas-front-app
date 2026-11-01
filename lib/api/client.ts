const API_URL = process.env.NEXT_PUBLIC_API_URL;
// const API_URL = "/api/v1/";

const getBaseUrl = () => {
  // If running in the browser, relative paths work natively
  if (typeof window !== "undefined") {
    return "";
  }
  // Server-side: fallback to localhost or use your environment variable
  return process.env.NEXT_PUBLIC_API_URL;
};

export async function customFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const baseURL = getBaseUrl();

  // Combine base URL and path safely (ensures no double slashes)
  const fullUrl = url.startsWith("http")
    ? url
    : `${baseURL}${url.startsWith("/") ? "" : "/"}${url}`;

  console.log("fullUrl", fullUrl);
  const response = await fetch(`${fullUrl}`, {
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
