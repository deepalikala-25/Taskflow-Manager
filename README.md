# React + TypeScript + Vite

This project uses a minimal setup to get React working with Vite, featuring Hot Module Replacement (HMR) and Oxlint rules for code quality and consistency.

## Official React Plugins

Two official plugins are currently available:

- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)** – Uses Oxc for fast React refresh and development.
- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc)** – Uses SWC for fast compilation and React refresh.

The React Compiler is not enabled in this template by default because it can impact development and build performance. To enable it, refer to the official React Compiler documentation.

## Expanding the Oxlint Configuration

For production applications, we recommend enabling type-aware linting rules by installing `tsrs` and updating your `.oxlintrc.json` configuration:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": [
      "warn",
      {
        "allowConstantExport": true
      }
    ]
  }
}
```
