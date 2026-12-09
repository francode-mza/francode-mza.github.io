export interface PyramidFacet {
    readonly aiTags: readonly string[];
    readonly aiTitle?: string;
    readonly disciplineNote?: { readonly label: string; readonly to: string; };
    readonly disciplineTags: { readonly label: string; readonly tags: readonly string[]; };
    readonly headline: readonly string[];
    readonly level: string;
    readonly practices: readonly string[];
    readonly slug: string;
    readonly subsections: readonly string[];
    readonly title: string;
}
