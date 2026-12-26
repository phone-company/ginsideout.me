---
layout: post
title: "Smartphone-Sicherheit, Teil 1: GrapheneOS"
date: 2026-12-26 11:00:00 +0100
---

Auftakt einer kleinen Serie über Smartphone-Sicherheit. Den Anfang macht das Betriebssystem, denn es legt die Grundlage für alles Weitere. Danach folgen alternative App-Stores und Alternativen zu gängigen Apps. Die Fakten stammen aus den verlinkten Quellen, Stand 18.12.2026. Der Abschnitt „Mein Eindruck“ ist meine eigene Erfahrung.

## Was GrapheneOS ist

GrapheneOS ist ein auf Datenschutz und Sicherheit ausgerichtetes mobiles Betriebssystem, auf dem Android-Apps laufen. Nach Angaben des Projekts ist es ein quelloffenes Non-Profit-Projekt, 2014 gegründet und früher unter dem Namen CopperheadOS bekannt. Laut FAQ finanziert es sich vollständig über Spenden. Google-Apps und Google-Dienste sind nicht enthalten. Das Projekt gibt an, keine Analyse- oder Telemetriefunktionen zu haben. Die Standardverbindungen gehen nur zu GrapheneOS-Diensten und zu den DNS-Servern des jeweiligen Netzwerks. Nach Angaben der Entwickler gab es im April 2026 rund 400.000 aktive Nutzer, so steht es bei Wikipedia.

[Projektseite](https://grapheneos.org/) · [FAQ](https://grapheneos.org/faq) · [Wikipedia](https://en.wikipedia.org/wiki/GrapheneOS)

## Was es anders macht

- **Speicherschutz:** ein gehärteter Speicherverwalter (hardened_malloc) und, wo die Hardware es kann, Hardware-Memory-Tagging. Auch der Kernel ist gehärtet.
- **Abgeschottete Apps:** strengere SELinux- und seccomp-Regeln. JIT ist für die Android-Laufzeit abgeschaltet.
- **Berechtigungen:** zusätzliche Schalter für Netzwerk und Sensoren pro App. Mit Storage Scopes und Contact Scopes sieht eine App nur, was ihr freigegeben wurde. Die Kontaktliste ist dort standardmäßig leer.
- **Sperrbildschirm und Zugriff:** PIN-Scrambling gegen Mitlesen, Auto-Neustart (Standard 18 Stunden, einstellbar von 10 Minuten bis 72 Stunden) und ein USB-C-Port, der gesperrt standardmäßig nur lädt.
- **Duress-PIN:** Wird sie eingegeben, löscht sie Gerät und eSIMs unwiderruflich.
- **Profile:** bis zu 32 Nutzerprofile mit getrennten Apps, Daten und Schlüsseln, dazu Private Space.
- **Eigene Apps:** Vanadium (gehärteter Browser), PDF-Viewer, Kamera, Seedvault-Backup und die Auditor-App zur Geräteprüfung.

Laut Projektseite ist manches noch nicht fertig: Die vollständige Cookie-Partitionierung fehlt, ein besseres Backup als Seedvault ist geplant, und das Blockieren von VPN-Lecks gilt noch nicht als vollständig.

[Funktionen](https://grapheneos.org/features) · [Projektseite](https://grapheneos.org/)

## Welche Geräte

GrapheneOS läuft nur auf ausgewählten Geräten, bisher auf Googles Pixel-Modellen. Das Projekt begründet das mit Hardwareanforderungen wie Verified Boot, StrongBox-Keystore und getrennten Funkmodulen. Bei den meisten anderen Geräten verhindern Hardware und Firmware nach seiner Darstellung ein ausreichend sicheres Ergebnis. Offiziell unterstützt werden Pixel 6a und neuer. Die FAQ empfiehlt Pixel 8 und neuer, wegen mindestens sieben Jahren Updates und Hardware-Memory-Tagging. Für die Pixel-11-Reihe gibt es seit Dezember 2026 experimentelle Builds (Version 2026121000), einen Termin für eine stabile Version nannte das Projekt laut Bericht nicht.

Ein erstes Nicht-Pixel-Gerät ist angekündigt: Motorola hat im März 2026 eine Partnerschaft bekannt gegeben. GrapheneOS-taugliche Motorola-Geräte werden laut Galaxus ab 2027 erwartet, das Signature 27 soll das erste sein.

Ein Kritikpunkt, den Tuta in einem Beitrag nennt: Wer ein Pixel kauft, zahlt dafür Geld an Google, auch wenn keine Google-Apps darauf laufen.

[FAQ](https://grapheneos.org/faq) · [BornCity zu Pixel 11](https://borncity.com/news/grapheneos-fuer-pixel-11-experimenteller-support-fuer-vier-modelle/) · [Galaxus zu Motorola](https://www.galaxus.ch/en/page/grapheneos-good-cooperation-with-motorola-and-qualcomm-problems-with-google-43580) · [Galaxus zum Signature 27](https://www.galaxus.de/en/page/grapheneos-is-set-to-come-to-more-motorola-smartphones-44388) · [Tuta](https://tuta.com/de/blog/degoogled-phones)

## Installation

Das Projekt bietet einen Web-Installer an, der im Browser läuft: auf Windows, macOS, Linux und ChromeOS, oder auf einem Android-Gerät. Nötig sind ein Chromium-basierter Browser (etwa Vanadium, Chrome oder Edge), ein USB-C-Kabel, ein Rechner ohne virtuelle Maschine und ein offiziell unterstütztes Modell, keine Variante mit Providerbindung, da diese das Entsperren des Bootloaders blockieren kann.

Die Schritte laut Anleitung:

1. OEM-Entsperrung in den Entwickleroptionen einschalten.
2. Im Fastboot-Modus starten und das Gerät verbinden.
3. Bootloader entsperren, dabei werden alle Daten gelöscht.
4. Das GrapheneOS-Image aufspielen.
5. Bootloader wieder sperren, dabei werden die Daten erneut gelöscht.
6. Nach der Einrichtung die OEM-Entsperrung wieder ausschalten.

Mit gesperrtem Bootloader greift Verified Boot, das Änderungen an den Systempartitionen erkennt. Bei Pixels ab der 6. Generation lässt sich der Schlüssel-Hash beim Start prüfen. Die Auditor-App kann das Gerät zusätzlich per Hardware-Attestierung prüfen, lokal mit einem zweiten Android-Gerät oder über einen optionalen Überwachungsdienst.

[Installationsanleitung](https://grapheneos.org/install/web)

## Im Alltag

Wer Google-Dienste braucht, kann „Sandboxed Google Play“ über den GrapheneOS-App-Store installieren. Es läuft wie eine normale App ohne Sonderrechte, entweder im Hauptprofil oder in einem getrennten Profil. Die meisten Funktionen gehen laut Projekt, auch In-App-Käufe. Was privilegierten Zugriff aufs System braucht, geht nicht. RCS mit Google Messages funktioniert nach der Anleitung nur im Hauptprofil.

Systemupdates laufen automatisch, die Prüfung erfolgt etwa alle sechs Stunden, zum Anwenden ist ein Neustart nötig. Wer eSIMs verwalten oder hinzufügen will, muss die eSIM-Unterstützung in den Einstellungen einschalten. Das Projekt empfiehlt außerdem, Alternativen ohne Play zu bevorzugen, wo sie funktionieren.

[Nutzungshinweise](https://grapheneos.org/usage)

## Wo es Grenzen gibt

**Banking-Apps.** Viele hängen an den Play-Diensten, und manche prüfen die Integrität des Geräts. Nach der Nutzungsseite besteht GrapheneOS den basicIntegrity-Check von SafetyNet, aber nicht ctsProfileMatch, und täuscht keine Attestierungsergebnisse vor. Im Forum steht, dass es als nicht von Google zertifiziertes System die höheren Play-Integrity-Stufen nicht erfüllt. Das Projekt garantiert nichts, verweist aber auf eine von der Community gepflegte Kompatibilitätsliste bei PrivSec.dev. Ob die eigene Bank-App läuft, muss man daher vorab prüfen.

**Kontaktloses Bezahlen mit Google Wallet.** Laut Android Authority und PhoneArena geht es unter GrapheneOS nicht. GrapheneOS nennt die Prüfung von Google in einem Beitrag auf X vom 28.11.2026 eine „phony security check“. Googles eigene Supportseite führt Geräte mit Custom-ROMs laut PhoneArena als nicht berechtigt für kontaktloses Bezahlen. Beide Seiten beschreiben also dasselbe Ergebnis, bewerten es aber gegensätzlich.

[Nutzungshinweise](https://grapheneos.org/usage) · [Forum: App-Kompatibilität](https://discuss.grapheneos.org/d/8330-app-compatibility-with-grapheneos) · [PrivSec.dev-Liste](https://github.com/PrivSec-dev/banking-apps-compat-report) · [PhoneArena](https://www.phonearena.com/news/grapheneos-on-a-pixel-10-pro-still-cant-use-google-wallet-and-google-gets-the-blame_id185269) · [Android Authority](https://androidauthority.com/grapheneos-google-wallet-restrictions-3741100)

## Mein Eindruck

Ich nutze GrapheneOS seit einigen Jahren. Die Umstellung vom iPhone beziehungsweise vom normalen Google Pixel war am Anfang schon eine Umstellung. Von Update zu Update wurde es immer besser. Man muss am Ball bleiben und sollte zu Beginn nicht versuchen, sein komplettes Smartphone-Leben umzukrempeln. Den Play Store kann man weiterhin nutzen. Alles ist nur besser einstellbar, und mit GrapheneOS entscheide ich endlich wirklich selbst über mein Smartphone.

## Als Nächstes

Weiter geht es mit alternativen App-Stores und mit Alternativen zu gängigen Apps.
