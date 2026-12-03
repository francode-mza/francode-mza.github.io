import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDirectory: string = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    build: { manifest: true },
    plugins: [react()],
    resolve: {
        alias: {
            '@app': path.resolve(rootDirectory, 'src/app'),
            '@shared': path.resolve(rootDirectory, 'src/shared'),
            '@features': path.resolve(rootDirectory, 'src/features'),
            '@tests': path.resolve(rootDirectory, 'tests')
        }
    }
});
