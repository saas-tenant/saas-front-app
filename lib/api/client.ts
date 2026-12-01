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

  const isFormData =
    typeof FormData !== "undefined" && options?.body instanceof FormData;
  const headers: HeadersInit = {
    ...(!isFormData && { "Content-Type": "application/json" }),
    ...options?.headers,
  };

  // If options?.headers still somehow sets Content-Type for FormData, remove it
  if (isFormData && "Content-Type" in headers) {
    delete (headers as Record<string, string>)["Content-Type"];
  }
  console.log("fullUrl", fullUrl);
  const response = await fetch(`${fullUrl}`, {
    ...options,
    credentials: "include",
    headers: headers,
  });

  if (!response.ok) {
    console.error(
      `API request failed: ${response.status} ${response.statusText}`,
    );
    throw new Error(`API request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return (await response.json()) as T;
  }

  // Return Blob for binary / file downloads
  return (await response.blob()) as unknown as T;

  return response.json();
}
