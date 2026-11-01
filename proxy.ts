import { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const hostname = request.headers.get("host");
  // console.log("HOST HEADERS:", {
  //   host: request.headers.get("host"),
  //   xForwardedHost: request.headers.get("x-forwarded-host"),
  // });
  // acme.yourapp.com:3000
  const tenant = hostname?.split(".")[0];
  // console.log(tenant);
  // ...
}
