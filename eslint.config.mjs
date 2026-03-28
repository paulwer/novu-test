import unusedImports from "eslint-plugin-unused-imports"
import path from "node:path"
import { fileURLToPath } from "node:url"
import js from "@eslint/js"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
})

export default [
    {
        ignores: [
            "**/node_modules",
            "**/package-lock.json",
            "**/pnpm-lock.yaml",
            "public/assets",
            "**/.vscode",
            "**/shared/api/generated",
        ],
    },
    ...compat
        .extends(
            "plugin:@typescript-eslint/recommended",
            "plugin:solid/typescript",
            "prettier",
        )
        .map((config) => ({
            ...config,
            files: ["**/*.{ts,tsx}"],
        })),
    {
        files: ["**/*.{ts,tsx}"],

        plugins: {
            "unused-imports": unusedImports,
        },

        rules: {
            "no-var": "error",
            "prefer-const": "error",
            "no-console": "warn",
            "no-else-return": "error",
            "no-return-await": "error",
            "unused-imports/no-unused-imports": "error",
            "max-classes-per-file": ["error", 1],
            "dot-notation": "warn",
            "dot-location": ["error", "property"],
            "no-empty-function": "warn",
            "@typescript-eslint/no-empty-function": "warn",
            "@typescript-eslint/no-unused-vars": "warn",
        },
    },
]
