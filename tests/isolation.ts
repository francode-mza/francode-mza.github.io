import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

export interface SpecPartition {
    isolated: string[];
    shared: string[];
}

const specFilePattern = /\.spec\.tsx?$/;
const moduleMockPattern = /\bvi\.(mock|doMock|unmock|doUnmock)\(/;

export function mocksModules(source: string): boolean {
    return moduleMockPattern.test(source);
}

export function partitionSpecs(rootDirectory: string, testsDirectory: string): SpecPartition {
    const specs: string[] = readdirSync(path.join(rootDirectory, testsDirectory), { recursive: true, encoding: 'utf8' }).filter((
        file: string
    ): boolean => specFilePattern.test(file)).map((file: string): string => path.posix.join(testsDirectory, file.split(path.sep).join('/')))
        .sort();
    const isolated: string[] = specs.filter((spec: string): boolean => mocksModules(readFileSync(path.join(rootDirectory, spec), 'utf8')));

    return { isolated, shared: specs.filter((spec: string): boolean => !isolated.includes(spec)) };
}

export function restorePristineDocument(document: Document): void {
    document.head.replaceChildren();
    document.body.replaceChildren();
    for (const element of [document.documentElement, document.body]) {
        for (const name of element.getAttributeNames()) {
            element.removeAttribute(name);
        }
    }
}
