# GEMINI Project Overview: File/Text Converter

## Project Overview

This is a web application built with Next.js that functions as a "File/Text Converter". It allows users to either input text directly or upload a file. The application then calculates and displays the content's size in bytes, its full binary representation, and its hexadecimal (HEX) representation. This tool is useful for developers and anyone needing to inspect the low-level byte-level data of text or files.

The application is built using a modern frontend stack:
- **Framework:** Next.js
- **Language:** TypeScript
- **UI Library:** React
- **Styling:** Tailwind CSS

The main application logic is contained within a single client-side React component located at `src/app/page.tsx`.

## Building and Running

The project uses `npm` as its package manager. The following scripts are available in `package.json`:

-   **To run the development server:**
    ```bash
    npm run dev
    ```
    This will start the application on [http://localhost:3000](http://localhost:3000).

-   **To create a production build:**
    ```bash
    npm run build
    ```

-   **To start the production server:**
    ```bash
    npm run start
    ```

-   **To run the linter:**
    ```bash
    npm run lint
    ```

## Development Conventions

-   **Client-Side Rendering:** The main component uses the `'use client'` directive, indicating that it is rendered on the client-side, allowing for the use of React hooks like `useState`.
-   **Styling:** The project is configured with Tailwind CSS. Utility classes are used directly in the JSX for styling. The configuration is located in `tailwind.config.js`.
-   **TypeScript:** The project uses TypeScript with strict mode enabled (`"strict": true` in `tsconfig.json`) for robust type-checking. It also uses path aliases (`@/*`) for cleaner imports from the `src` directory.
-   **File Handling:** File uploads are handled entirely on the client-side using the `FileReader` API to read the file's content as an `ArrayBuffer`, which is then processed into binary and hex strings.
-   **Text Encoding:** Text input is encoded using `TextEncoder` to get its UTF-8 byte representation, which is then used for binary and hex conversions. This ensures correct handling of multi-byte characters.
