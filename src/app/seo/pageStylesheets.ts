export interface ManifestChunk {
    readonly css?: readonly string[];
    readonly file: string;
    readonly imports?: readonly string[];
    readonly isEntry?: boolean;
}

export type BuildManifest = Readonly<Record<string, ManifestChunk>>;

export const PAGE_MODULES: Readonly<Record<string, readonly string[]>> = { '/': ['src/app/home/HomePage.tsx'] };

function collectCss(manifest: BuildManifest, key: string, seen: Set<string>, css: string[]): void {
    const chunk: ManifestChunk | undefined = manifest[key];

    if (chunk === undefined || seen.has(key)) {
        return;
    }

    seen.add(key);

    for (const imported of chunk.imports ?? []) {
        collectCss(manifest, imported, seen, css);
    }

    for (const file of chunk.css ?? []) {
        if (!css.includes(file)) {
            css.push(file);
        }
    }
}

export function pageStylesheetFiles(manifest: BuildManifest, path: string): readonly string[] {
    const entryCss: string[] = [];
    const pageCss: string[] = [];
    const seen: Set<string> = new Set();

    for (const [key, chunk] of Object.entries(manifest)) {
        if (chunk.isEntry === true) {
            collectCss(manifest, key, seen, entryCss);
        }
    }

    for (const module of PAGE_MODULES[path] ?? []) {
        collectCss(manifest, module, seen, pageCss);
    }

    return pageCss.filter((file: string): boolean => !entryCss.includes(file));
}

export function pageStylesheetTags(manifest: BuildManifest, path: string): readonly string[] {
    return pageStylesheetFiles(manifest, path).map((file: string): string => `<link rel="stylesheet" crossorigin href="/${file}">`);
}
