# ginsideout.me

## Neuer Beitrag
1. Im Ordner `_posts` eine Datei anlegen, Name nach dem Muster `2026-12-20-mein-titel.md`
   (beim ersten Beitrag den Ordner gleich mit anlegen: `_posts/2026-12-20-mein-titel.md`).
2. Inhalt aus `_drafts/vorlage.md` kopieren, Titel und Text ändern.
3. Speichern (Commit). Nach etwa ein bis zwei Minuten ist der Beitrag online.

Ein Datum in der Zukunft wird erst angezeigt, wenn die Seite danach neu gebaut wird.
Bilder nach `assets/` legen und so einbinden: `![Beschreibung](/assets/bild.jpg)`

## Online stellen
Alle Dateien in ein neues GitHub-Repo legen, dann Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
Danach dort unter "Custom domain" `ginsideout.me` eintragen und die DNS-Einträge setzen.
