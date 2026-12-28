# About
This is a test application for understanding and learning about 'the digitla materil', i.e. objects, for digital product development.  

# objectLabs: conversation summary from Claude



Date: 2026-12-28

## Starting point
- The dLab repo (`~/Documents/repos/dLab`) holds ideas for designerly methods and tools for developing digital products (theFlipped, theIndigo, Pigalle, aStartingPlace).
- The idea file `objectLabs.md` says digital product material is objects and classes. Context is also objects (recursive, "holographic"), and systems theory is the main method.
- The proposed tool is a playground of simple, loosely coupled web apps that show objects, classes, DCI and MVC and simulate real problems.

## Git state of the idea file
- Original draft: commit `f679be3`, tag `objectLabs-20261228-1443`.
- After typo fixes and sharpening (the user's voice kept): commit `04f7fd6`, tag `objectLabs-20261228-1444`.
- Tag format: `objectLabs-YYYYMMDD-HHMM`. Nothing is pushed.
- Open decisions for the user:
  - The title is still a long sentence.
  - "Holographic" is unexplained.
  - "Complex in nature" has no stated reason.

## The app: `objectLabs-app/`
A single-page app (Bootstrap 5.3.3, vendored in `vendor/`, so it works offline).
- `server.py` is a Python standard-library server on port 8765 with a small file API. A plain browser page can't write files freely, hence the server.
- `index.html` is the whole front end.
- `preservation.md` is the example model.

**Run it:** `python3 server.py`, then open **http://127.0.0.1:8765**.
Do not open `index.html` as a file. The page then shows "cannot reach server.py". The message now explains this.

### Model format (Markdown)
```
## Classes
### Name
Description.
- attr: type = default
- method()
- -> OtherClass : relation label

## Roles
### RoleName
Description.
- method()          (the role's contract)

## Use cases
### Name
Description.
- new x:Class
- x.attr = value
- cast Role = x
- a -> b.method      (a and b can be objects or roles)
```

### Features
1. **Model editor, Open and Save.** The model saves as `.md`. Objects and runs save as `<name>.objects.json`.
2. **Class diagram (SVG).** UML-style boxes with attributes and methods, and labelled relation arrows. Classes touched by the last run are highlighted green.
3. **Use cases as the origin of all activity.**
   - Run buttons instantiate objects and send messages.
   - A collaboration diagram shows the use case at the top, with "creates" and "uses" arrows to the objects and numbered messages between them.
   - Each object card says which use case created it. A dropdown shows earlier runs.
4. **DCI.**
   - The `## Roles` section declares roles with contracts.
   - `cast Role = object` makes an object play a role in a use case, which is the DCI context.
   - Messages go between roles. Role-playing objects are purple in the diagram.
5. **Domain-fit warnings in the log:**
   - an unknown class or object
   - a missing attribute or method
   - a message between classes with no relation
   - an object that lacks a method the role's contract needs
   - a message outside the role's contract

## Known limits and ideas
- Arrows are straight lines, so one can pass through a box. Several arrows between the same two objects get crowded.
- The example model has a real gap: use cases send `Archivist -> Metadata` messages, but the class has no such relation. Either add `- -> Metadata : describes` or keep it as a teaching example.
- A leftover `selftest.json` from testing may need deleting.
- **Not committed yet.** Plan: commit `objectLabs-app/` (including `vendor/`) and tag it.
- Next possibilities:
  - fix the diagram layout
  - add MVC (views and controllers as objects)
  - add a second example model
  - add a one-click launcher that starts the server and opens the browser
