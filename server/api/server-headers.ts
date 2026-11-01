import "server-only";

import { headers } from "next/headers";

export async function getServerApiHeaders(): Promise<HeadersInit> {
  const incomingHeaders = await headers();

  const cookie = incomingHeaders.get("cookie");

  const tenantHost =
    incomingHeaders.get("x-forwarded-host") ?? incomingHeaders.get("host");

  return {
    ...(cookie ? { Cookie: cookie } : {}),
    ...(tenantHost ? { "X-Tenant-Host": tenantHost } : {}),
  };
}
