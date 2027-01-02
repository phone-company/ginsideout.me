---
layout: post
title: "Chiffre 1.48: Finger weg von meinen Notizen"
---

Neue Version meiner Notiz-App für Android. Diesmal geht es um die Blicke der anderen: im Bus, im Büro, am Küchentisch. Chiffre zeigt jetzt weniger, wenn du es nicht willst, und schließt schneller ab.

<img src="/assets/bilder/chiffre-1-48.jpg" alt="Chiffre 1.48: Logo, die drei Neuerungen und zwei Bildschirme der App, links die Notizliste mit unscharfen Karten, rechts der Schalter für Schnell sperren" width="1600" height="900">

## Sichtschutz

Mit eingeschaltetem Sichtschutz sind die Notizen in der Liste unscharf. Was draufsteht, sieht man erst, wenn man will: Der erste Tipp macht eine Karte für 5 Sekunden scharf, der zweite öffnet sie. Ablaufdatum und Erinnerung bleiben sichtbar, damit du weißt, welche Karte gemeint ist.

Das gilt auch für Benachrichtigungen. Warnt Chiffre, dass eine Notiz bald gelöscht wird, öffnet ein Tipp darauf die Liste, die Karte bleibt abgedeckt. Unten steht ein Hinweis mit „Ansehen“, erst der deckt die Notiz auf.

## Schnell sperren

Zweimal kurz „Leiser“ drücken, und Chiffre ist zu. Praktisch, wenn jemand unerwartet neben dir steht. Mit eingeschaltetem TalkBack ist die Funktion aus, damit sie nicht mit der Bedienung kollidiert.

## Handy gesperrt, Chiffre auch

Bisher blieb Chiffre nach dem Sperren des Handys noch offen, solange die eingestellte Sperrzeit nicht um war. Das ist vorbei: Sperrst du das Handy, sperrt Chiffre sofort. Die Sperrzeit gilt nur noch, wenn du kurz in eine andere App wechselst.

Dazu gehört eine Lücke, die ich beim Testen selbst gefunden habe: War ein Bild geöffnet, zum Beispiel ein Foto vom Ausweis, blitzte es nach dem Entsperren des Handys kurz auf. Jetzt schließen Bildansicht und Menüs beim Sperren sofort, ohne Animation. In meinen Tests war danach nichts mehr zu sehen.

## Was sonst neu ist

- **Erstellt und geändert:** Geöffnete Notizen zeigen, wann sie angelegt und zuletzt bearbeitet wurden, mit echtem Datum.
- **Automatisch löschen direkt umschalten:** beim Lesen unter „Ablauf ändern“ und auch für mehrere Notizen auf einmal.
- **Gesperrt ist gesperrt:** Checklisten in gesperrten Notizen lassen sich nicht mehr abhaken, und beim Umbenennen von Etiketten bleiben gesperrte Notizen unberührt. Sperrst du eine Notiz, die sich automatisch löschen würde, sagt Chiffre dir, dass das Löschen jetzt ruht.
- **Verständlichere Meldung beim Fingerabdruck:** Manchmal gibt Android den Fingerabdruck nicht frei, bei mir nach dem Entsperren des Handys per Fingerabdruck. Chiffre sagt jetzt, was hilft: Handy einmal sperren und mit der PIN entsperren.
- **Kleine Korrekturen:** Eigene Farben bleiben erhalten, wenn Chiffre einen älteren Tresor auf die neue Verschlüsselung umstellt. QR-Notizen, die als Text per Messenger kamen, lassen sich auch mit Zeilenumbrüchen öffnen.

Sichtschutz, Schnell sperren und die Datumszeile findest du unter Einstellungen → Erweitert. Sichtschutz und Schnell sperren sind zunächst ausgeschaltet.

## Die Anleitung spricht jetzt Englisch

Deutsch ist keine Weltsprache, deshalb gibt es [chiffre.me](https://chiffre.me) samt Anleitung jetzt auch auf Englisch. Außerdem steht in der Anleitung jetzt überall dran, welche Funktionen nur unter „Erweitert“ zu finden sind: [chiffre.me/anleitung](https://chiffre.me/anleitung.html)

## Ausprobieren

Chiffre ist kostenlos, Open Source (MIT-Lizenz) und läuft ab Android 8.0. Die APK gibt es auf [GitHub](https://github.com/phone-company/chiffre/releases/latest), mehr auf [chiffre.me](https://chiffre.me).

Wer Chiffre über mein eigenes F-Droid-Repo installiert hat, bekommt das Update automatisch. Neu dabei? Auf dem Handy mit F-Droid [diesen Link antippen](https://chiffre.me/fdroid/repo?fingerprint=5CDFF603D0859006D775E02E2F18E2BB1A8136DFE7648B068051025DF9DF1BD4) und bestätigen. Adresse, Fingerabdruck und QR-Code stehen auf [chiffre.me](https://chiffre.me/#fdroid).
