export interface ManifestChunk {
    readonly css?: readonly string[];
    readonly file: string;
    readonly imports?: readonly string[];
    readonly isEntry?: boolean;
}

export type BuildManifest = Readonly<Record<string, ManifestChunk>>;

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

export function pageStylesheetFiles(manifest: BuildManifest, pageModules: readonly string[]): readonly string[] {
    const entryCss: string[] = [];
    const pageCss: string[] = [];
    const seen: Set<string> = new Set();

    for (const [key, chunk] of Object.entries(manifest)) {
        if (chunk.isEntry === true) {
            collectCss(manifest, key, seen, entryCss);
        }
    }

    for (const pageModule of pageModules) {
        collectCss(manifest, pageModule, seen, pageCss);
    }

    return pageCss.filter((file: string): boolean => !entryCss.includes(file));
}

export function pageStylesheetTags(manifest: BuildManifest, pageModules: readonly string[]): readonly string[] {
    return pageStylesheetFiles(manifest, pageModules).map((file: string): string => `<link rel="stylesheet" crossorigin href="/${file}">`);
}
