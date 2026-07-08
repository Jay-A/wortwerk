# React + TypeScript + Vite

This project is built with React, TypeScript, and Vite.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed%20on-GitHub%20Pages-222222?logo=github)


Wortwerk is a German vocabulary learning application built on top of this stack. 
It uses React components, TypeScript types, and Vite tooling to provide a fast development experience with hot module replacement (HMR).
It then uses GitHub Workflows to test (eventually), build, and deploy to gh-pages:

**Live application:** https://jay-a.github.io/wortwerk/

## Wortwerk

Wortwerk is a German vocabulary trainer featuring:

* German flashcards
* Substantiv (noun) practice
* Der / die / das article testing
* Multiple-choice definition questions
* CSV-based vocabulary loading

## Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Data Sources

Vocabulary data is derived from German language resources provided through the DWDS API:

* https://www.dwds.de/d/api

The vocabulary data is used for educational and language-learning purposes. The underlying vocabulary resources may have separate licensing terms from the application source code.

## React + TypeScript + Vite Template Information

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

* [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
* [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on development and build performance. To enable it, see the official documentation:

https://react.dev/learn/react-compiler/installation

## Expanding the ESLint Configuration

If you are developing a production application, you can enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

You can also install additional React-specific ESLint plugins:

* [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x)
* [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom)

## License

The Wortwerk application source code is licensed under the MIT License.

Vocabulary data may have separate licensing terms and is not necessarily covered by the software license.