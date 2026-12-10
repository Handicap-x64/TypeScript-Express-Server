import express, { type Express, type Request, type Response } from "express";

// Routers
import viewsRouter from "./routes/views.js";

import { PUBLIC_DIR } from "./paths.js";

const app: Express = express();

// Middelwares
express.static(PUBLIC_DIR);

app.get("/", viewsRouter);

app.listen(process.env.PORT, (): void => {
    console.log(`Servidor corriendo en http://localhost:${process.env.PORT ?? 3000}`);
})