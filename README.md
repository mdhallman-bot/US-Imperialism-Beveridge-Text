# Beveridge Reading Challenge #1 — Digital Annotated Reading

Student-facing U.S. History primary-source reading adapted from the printable **Albert J. Beveridge, “The March of the Flag” (September 16, 1898)** packet. Students can highlight in yellow/blue, mark one confusing sentence, write a paraphrase and select evidence; optional notes are available for all six paragraphs. This is the **reading**, not the separate five-MC/three-short-answer response assignment.

- `index.html`: layout and original historical excerpts / vocabulary notes
- `assets/app.js`: annotation, cloud state, local offline drafts, verified cloud writes, conflict protections
- `assets/pdf-writer.js`: offline PDF writer; no CDN dependency

## Cloud integration

Endpoint is embedded in `assets/app.js` and corresponds to contract `BEV_RC1_SAVE_V1`, lesson ID `IMPERIALISM_D1_BEVERIDGE_READING_V1`, and Apps Script sheet `Imperialism_D1_Beveridge_Read` with revision history `Imperialism_D1_Bev_History`.

The teacher's Google Apps Script project holds `SHEET_ID` in Script Properties. Do not store student names, school IDs or any private student information in this repository. Alias-only access is not authentication.

## Release status

**Not yet certified classroom-ready.** Static checks and a local generated 3-page long-answer PDF test have passed. The following need hands-on verification with a disposable alias in the deployed browser: server diagnostic, cloud save/verify, reload and second-device restore, offline and multi-tab conflict handling, highlight restore, full-length PDF and Emergency PDF, browser console/accessibility, and published asset load.

Test with dummy data only and verify the private Sheet's new dedicated tab. Do not change the separate School Begins assignment or its tabs.