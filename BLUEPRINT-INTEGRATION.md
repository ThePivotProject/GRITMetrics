# GRIT Training Program Blueprint

Standalone static coach editor and canvas-based PNG renderer. No API key, database migration, athlete data, or images in source. Photos are session-local. The optional browser speech engine and keyboard dictation are device dependent; dictate headings or edit the fields directly. Draft JSON exports omit photos.

## Merge into the current Vercel app source

1. Copy blueprint.html and blueprint.js together into the same static directory as the current production index.html (do not replace production with the older GitHub index).
2. Add an anchor in the existing sidebar adjacent to Setup Guide: <a class="nav-item" href="blueprint.html" style="text-decoration:none"><span class="nav-icon">▤</span> Training Blueprint</a>.
3. Add a mobile-accessible anchor to the existing drill selector: <a class="pitching-entry" href="blueprint.html">TRAINING BLUEPRINT ↗</a>.
4. Keep all other live source files, including athlete-memory.js and new video, roster, assignment, and TV modules. Static cleanUrls makes /blueprint available. Verify actual browser dictation parsing, preview and PNG export before production. The original printable style is reproduced by a deterministic canvas template; coach-provided photos are not AI altered. No automatic treatment guidance, automated assignment or database persistence.

Tested on the live Vercel app with dummy data (reviewed visual preview and downloaded PNG). Native microphone and iOS share/print still require real-device verification.
