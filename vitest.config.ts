import { defineConfig } from "vitest/config";
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
    test: {
        environment: "node",
        // Тестовые файлы
        include: ["**/__tests__/**/*.test.ts"],
        coverage: {
            provider: "v8",
            // Папка для отчётов
            reportsDirectory: "coverage",
            reporter: ["json", "lcov", "text", "clover"],
            // Какие файлы включать в покрытие. Точка входа (index.ts) исключена:
            // её не тестируют, а на маленьком проекте она одна тянет покрытие вниз
            include: ["src/**/*.ts"],
            exclude: ["src/index.ts"],
            // Порог покрытия: ниже него `make test-coverage` падает,
            // и сборка в CI краснеет вместе с ним
            thresholds: {
                lines: 80,
                functions: 80,
                branches: 80,
                statements: 80,
            },
        },
    },
    resolve: {
        alias: {
            '#entities': fileURLToPath(
                new URL('./src/entities', import.meta.url),
            ),
            '#shared': fileURLToPath(
                new URL('./src/shared', import.meta.url),
            ),
            '#app': fileURLToPath(
                new URL('./src/app', import.meta.url),
            ),
        },
    },
});