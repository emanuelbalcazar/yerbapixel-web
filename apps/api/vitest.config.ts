import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      // text + summary en terminal; html/lcov para archivo; json* para la UI de Vitest
      reporter: ['text', 'text-summary', 'html', 'lcov', 'json', 'json-summary'],
      reportsDirectory: './coverage',
      // Solo lógica de negocio / infra con comportamiento (no DTO, types, modules, Prisma wiring)
      all: true,
      include: [
        'src/**/*.controller.ts',
        'src/**/*.service.ts',
        'src/**/*.entity.ts',
        'src/common/filters/**/*.ts',
        'src/common/interceptors/**/*.ts',
        'src/common/interfaces/response/paginated.interface.ts',
      ],
      exclude: ['src/**/*.spec.ts', 'src/prisma/**'],
      // Umbrales base: `test:cov` falla si bajan. Subir cuando crezca la suite.
      thresholds: {
        lines: 50,
        functions: 50,
        branches: 35,
        statements: 50,
      },
    },
  },
});
