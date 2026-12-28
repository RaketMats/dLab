# About
This is an application created by Gemini that is a design solution to the problem of how to learn and create some kind of pattern to understand the core of information management.  
Further documentation about the origin is tbd.  
The application scans the local directory and from a mockup set of business rules creates metadata for the files found.

## Review notes (2026-12-28)
Read through `document_metadata_dci_studio_local_catalog.html` (code read only, not run in a browser).

### What it is
A single-file web app. No server needed; open it directly in a browser.

### How it works
- **Catalog:** starts with three made-up in-memory documents. "Open Local Folder" uses the File System Access API (Chrome/Edge), with a fallback folder picker, and lists the real files in the folder.
- **Config/schema:** `metadata-config.json` in the folder defines the allowed keys; a built-in default is used if absent. Default fields: `title`, `owner`, `classification`, `status`, `retention_class`, `keywords`, each with default value, required flag and description. Two governance rules are shown. The schema can be edited live in a drawer.
- **Inspector/editor:** edit key/value metadata per file, add custom keys, and "Save .meta.json" writes a sidecar `<filename>.meta.json` next to the document (directly to disk if a folder is open, otherwise as a download).
- **Export previews:** Dublin Core (JSON, XML) and PREMIS 3.0 (XML), with copy and save.
- **Diagram:** clickable SVG in tiers: Use Case -> `MetadataStructure` / `MetadataRuleSet` classes -> live document and config objects -> `MetadataHandlerInstance` (the DCI context). Saving animates the flow.

### Observations
- **Illustrates DCI, does not implement it.** The context exists in the diagram; in the code it is plain functions and a global `state` object. Unlike objectLabs, roles and contracts are not enforced or checked.
- **Needs internet.** Tailwind and Google Fonts load from a CDN; offline it looks unstyled. (objectLabs vendors Bootstrap to avoid this.)
- **The About text overstates it.** It says metadata is created from business rules. In fact the rules are displayed and the fields are editable, but nothing is auto-generated. Live validation of required fields is not verified.
- **Archiving domain.** Sample content uses OAIS, PAIMAS, pre-ingest, submission agreements and PREMIS. This is probably the origin documentation the About section says is still tbd.
