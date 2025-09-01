export * from "./src/anotherFile";

export function greet(name: string): string {
    return `Hello, ${name}! (from shared)`;
}
