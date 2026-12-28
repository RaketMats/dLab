# Document preservation

A small archive keeps documents and describes them with metadata in a catalog, so the information can be found and preserved over time.

## Classes

### Archivist
The person who registers and checks documents.
- name: string = Anna
- register()
- -> Catalog : maintains

### Document
Something worth preserving.
- title: string
- format: string = PDF
- checksum: string
- -> Metadata : described by

### Metadata
What we know about a document.
- subject: string
- created: string
- preservationLevel: string = standard
- describe()

### Catalog
The collection of metadata, saved as JSON.
- name: string = Main catalog
- entries: number = 0
- add()
- -> Metadata : references
- -> Document : references

## Roles

Roles are what DCI adds: in a use case an object plays a role, and the role says what it may be asked to do (its contract). The class says what the object is; the role says what it does here.

### Registrar
Drives the registration and knows the steps.
- register()

### Storage
Takes in what is registered.
- add()

### Description
Knows how to describe a document.
- describe()

## Use cases

### Register a document
The archivist registers a new document and adds its metadata to the catalog.
- new anna:Archivist
- new cat:Catalog
- new doc:Document
- doc.title = "Annual report 2025"
- doc.checksum = "9f2c41"
- new meta:Metadata
- meta.subject = "Finance"
- meta.created = "2025-12-31"
- anna -> meta.describe
- anna -> cat.add
- cat.entries = 1

### Raise preservation level
Shows an object being changed by a message, and a deliberate mistake (see the warnings in the log).
- new meta2:Metadata
- meta2.subject = "Contracts"
- meta2.preservationLevel = "long-term"
- meta2.owner = "Legal"
- anna -> meta2.archive

### Register with roles (DCI)
The same registration, but as a DCI context: objects are cast into roles and the interaction runs between the roles. The last step is a deliberate mistake.
- new clerk:Archivist
- new shelf:Catalog
- new m3:Metadata
- m3.subject = "Minutes"
- cast Registrar = clerk
- cast Storage = shelf
- cast Description = m3
- Registrar -> Description.describe
- Registrar -> Storage.add
- Registrar -> Storage.remove
