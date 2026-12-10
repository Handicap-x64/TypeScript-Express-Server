import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
 
const __filename: string = fileURLToPath(import.meta.url);
const __dirname: string = dirname(__filename);

// Folders
export const ROOT_DIR: string = join(__dirname, "..")
export const SRC_DIR: string = join(ROOT_DIR, "src");
export const DIST_DIR: string = join(ROOT_DIR, "dist");
export const PUBLIC_DIR: string = process.env.ENV === "development" ? join(SRC_DIR) : join("..", SRC_DIR, "public"); // else ENV=production
export const VIEWS_DIR: string = process.env.ENV === "development" ? join(SRC_DIR, "views") : join(DIST_DIR, "views"); // Same as above
export const ROUTES_DIR: string = join(SRC_DIR, "routes");

// Views Files
export const INDEX_HTML_FILE: string = join(VIEWS_DIR, "index.html"); 