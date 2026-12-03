import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { partitionSpecs, type SpecPartition } from './tests/isolation.ts';
import { testTimeoutMs } from './tests/timeouts.ts';

const rootDirectory: string = fileURLToPath(new URL('.', import.meta.url));
const specs: SpecPartition = partitionSpecs(rootDirectory, 'tests');

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@app': path.resolve(rootDirectory, 'src/app'),
            '@shared': path.resolve(rootDirectory, 'src/shared'),
            '@features': path.resolve(rootDirectory, 'src/features'),
            '@tests': path.resolve(rootDirectory, 'tests')
        }
    },
    test: {
        environment: 'jsdom',
        setupFiles: ['./tests/setup.ts'],
        testTimeout: testTimeoutMs,
        projects: [{ extends: true, test: { name: 'isolated', include: specs.isolated, isolate: true } }, {
            extends: true,
            test: { name: 'shared', include: specs.shared, pool: 'threads', isolate: false }
        }],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'html'],
            include: ['src/**/*.ts', 'src/**/*.tsx'],
            exclude: ['src/main.tsx', 'src/vite-env.d.ts'],
            thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 }
        }
    }
});
