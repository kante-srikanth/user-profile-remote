// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import federation from "@originjs/vite-plugin-federation";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react(),
//     federation({
//       name: "userProfileRemote",
//       filename: "remoteEntry.js",
//       exposes: {
//         "./mountApp": "./src/mountApp.tsx",
//       },
//       shared: ["react", "react-dom", "react-router-dom"],
//     }),
//   ],
//   build: {
//     target: "esnext",
//     minify: false,
//     cssCodeSplit: false,
//   },
//   server: {
//     port: 5001,
//     origin: "http://localhost:5001",
//     cors: true
//   },
// });

console.log("✅ Loaded vite.config.js");

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "userProfileRemote",
      filename: "remoteEntry.js",
      exposes: {
        "./mountApp": "./src/mountApp.tsx",
      },
      shared: ["react", "react-dom", "react-router-dom"],
      dev: true
    }),
  ],
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5001,
    strictPort: true,
    cors: true,
  },
});