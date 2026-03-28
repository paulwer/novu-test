import { defineConfig } from "vite"
import devtools from 'solid-devtools/vite'
import eslint from "vite-plugin-eslint2"
import solid from "vite-plugin-solid"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
    plugins: [
        devtools({
            autoname: true,
        }),
        solid(),
        eslint(),
        tailwindcss()
    ],
    server: {
        port: 5173,
    },
    build: {
        target: "esnext",
    },
})
