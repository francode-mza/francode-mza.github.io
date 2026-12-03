import type { BuildManifest } from '@app/seo/pageStylesheets';
import { PAGE_MODULES, pageStylesheetFiles, pageStylesheetTags } from '@app/seo/pageStylesheets';
import { describe, expect, it } from 'vitest';

const MANIFEST: BuildManifest = {
    'index.html': { css: ['assets/index.css'], file: 'assets/index.js', imports: ['_shared.js'], isEntry: true },
    '_shared.js': { css: ['assets/shared.css'], file: 'assets/shared.js' },
    '_plain.js': { file: 'assets/plain.js' },
    'src/app/home/HomePage.tsx': {
        css: ['assets/home.css', 'assets/home.css', 'assets/index.css'],
        file: 'assets/home.js',
        imports: ['_shared.js', '_missing.js', '_plain.js']
    }
};

describe('page stylesheets', (): void => {
    it('maps every lazy page to its module', (): void => {
        expect(PAGE_MODULES['/']).toEqual(['src/app/home/HomePage.tsx']);
    });

    it('links the css of the page chunk that the entry chunk does not already carry', (): void => {
        expect(pageStylesheetFiles(MANIFEST, '/')).toEqual(['assets/home.css']);
        expect(pageStylesheetTags(MANIFEST, '/')).toEqual(['<link rel="stylesheet" crossorigin href="/assets/home.css">']);
    });

    it('links nothing for a path without a lazy page', (): void => {
        expect(pageStylesheetTags(MANIFEST, '/404')).toEqual([]);
    });
});
