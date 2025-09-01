import React from "react";
import { anotherFile, greet } from "@shared";

export default function App() {
    anotherFile();

    return (
        <div>
            <h1>Vite + React + TS (Monorepo)</h1>
            <p>{greet("Client")}</p>
        </div>
    );
}
