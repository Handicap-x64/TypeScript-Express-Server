import { Router, type Request, type Response } from "express";
import { join } from "node:path";

import { INDEX_HTML_FILE } from "../paths.js";

const router: Router = Router();

router.get("/", (req: Request, res: Response): void => res.sendFile(INDEX_HTML_FILE));

export default router;