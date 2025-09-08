import { join } from "path";

export default function getDir(path?: "renderer" | "src" | "dist"): string {
  switch (path) {
    case "renderer":
      return join(__dirname, "../renderer/index.html");
    case "dist":
      return join(__dirname, "../dist");
    case "src":
      return join(__dirname, "../src");
    default:
      return __dirname;
  }
}
