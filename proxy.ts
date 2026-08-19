import { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const hostname = request.headers.get("host");

  // acme.yourapp.com:3000
  const tenant = hostname?.split(".")[0];
  console.log(tenant);
  // ...
}
