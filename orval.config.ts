import { defineConfig } from "orval";

export default defineConfig({
  saas: {
    input: {
      target: "http://localhost:4000/api-json",
    },

    output: {
      // baseUrl: "",
      mode: "tags-split",
      target: "lib/api/generated/endpoints",
      schemas: "lib/api/generated/models",

      client: "react-query",
      httpClient: "fetch",

      clean: true,
      formatter: "prettier",
      override: {
        mutator: {
          path: "lib/api/client.ts",
          name: "customFetch",
        },
      },
    },
  },
});
