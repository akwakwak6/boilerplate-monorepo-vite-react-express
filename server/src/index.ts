import express from "express";
import { greet, anotherFile } from "@shared";
import type { Request, Response } from "express";

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.get("/", (_req: Request, res: Response) => {
    res.json({ message: greet("Server") });
});

app.listen(port, () => {
    anotherFile();
    console.log(`Server listening on http://localhost:${port}`);
});
