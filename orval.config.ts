import { defineConfig } from "orval";

export default defineConfig({
  saas: {
    input: {
      target: "http://api.local:4000/docs/v1/swagger.json",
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
  go: {
    input: {
      target: "http://api.local:4001/swagger/doc.json",
    },

    output: {
      baseUrl: "go/api/v1",
      mode: "tags-split",
      target: "lib/api/go/endpoints",
      schemas: "lib/api/go/models",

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
