import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" → GitHub 저장소 이름이 무엇이든 그대로 동작합니다.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
