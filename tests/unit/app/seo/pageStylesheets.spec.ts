import type { BuildManifest } from '@app/seo/pageStylesheets';
import { pageStylesheetFiles, pageStylesheetTags } from '@app/seo/pageStylesheets';
import { describe, expect, it } from 'vitest';

const PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectPage.tsx';

const MANIFEST: BuildManifest = {
    'index.html': { css: ['assets/index.css'], file: 'assets/index.js', imports: ['_shared.js'], isEntry: true },
    '_shared.js': { css: ['assets/shared.css'], file: 'assets/shared.js' },
    '_plain.js': { file: 'assets/plain.js' },
    [PAGE_MODULE]: {
        css: ['assets/project.css', 'assets/project.css', 'assets/index.css'],
        file: 'assets/project.js',
        imports: ['_shared.js', '_missing.js', '_plain.js']
    }
};

describe('page stylesheets', (): void => {
    it('links the css of the page chunk that the entry chunk does not already carry', (): void => {
        expect(pageStylesheetFiles(MANIFEST, [PAGE_MODULE])).toEqual(['assets/project.css']);
        expect(pageStylesheetTags(MANIFEST, [PAGE_MODULE])).toEqual(['<link rel="stylesheet" crossorigin href="/assets/project.css">']);
    });

    it('links nothing for a page without a lazy module', (): void => {
        expect(pageStylesheetTags(MANIFEST, [])).toEqual([]);
    });
});
