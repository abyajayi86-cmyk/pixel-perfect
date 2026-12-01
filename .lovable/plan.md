# Honeytots inner-page refinement and navigation completion

## Goal

Finish the existing five-destination navigation migration and refine the public inner pages to match the supplied warm, editorial visual direction. The homepage, its shared appearance, and its behavior remain unchanged.

## Work

1. **Complete route compatibility**
   - Audit the actual route tree before changing it; keep Home, Our School, Admissions, Parents, and Contact as the five primary destinations.
   - Distinguish obsolete duplicate URLs from useful support pages. Keep useful pages, forms, and CMS-backed pages accessible; redirect only obsolete URLs to the matching section anchors or retained pages.
   - Preserve useful route content, existing links, forms, and CMS records.

2. **Refine inner-page presentation**
   - Build on the existing shared page renderer and page-hero patterns, scoped to inner pages so global styles and the homepage are unaffected.
   - Use the references' warm ivory, navy, restrained honey accents, elegant serif display headings, readable body text, varied image-and-text compositions, and clear contextual navigation.
   - Improve Our School, Admissions, Parents, Contact, and related supporting-page hierarchy using existing school photos and descriptive alt text.
   - Keep the existing CMS page-photo upload and replacement workflow; do not add another editor.

3. **Preserve content and functionality**
   - Keep the seven-step admissions process intact and fees limited to confirmed information.
   - Retain enquiry, visit-booking, map, authentication, and CMS behavior.
   - Do not add Phase Two/Three features or fabricate school facts.

4. **Validate**
   - Compare desktop and mobile homepage captures from before and after the inner-page work; verify its appearance and behavior remain unchanged.
   - Check the route audit, only-needed redirects, section anchors, image loading, forms, CMS image-field wiring, responsive layout, and current build diagnostics.

## Technical notes

- Reuse existing TanStack routes, `ContentPage`, `PageHero`, semantic color tokens, approved photo assets, and CMS page-image fields.
- Do not embed the uploaded reference collages as site content or introduce new dependencies.