import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Temporary migration warning: fix effect-driven state restoration before raising this to error.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);
