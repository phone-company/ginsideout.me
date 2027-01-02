---
layout: post
title: "Ubuntu Touch und das Volla Phone Quintus: Genauer hingeschaut"
---

Ubuntu Touch gehört zu den Linux-Systemen fürs Smartphone, die sich auf einem regulär verkauften Gerät installieren lassen. Die Pflege liegt bei der Stiftung UBports, von Canonical wird es seit 2017 nicht mehr gepflegt ([Notebookcheck](https://www.notebookcheck.com/UBports-haelt-Ubuntu-Touch-mit-Version-24-04-1-0-lebendig.1129081.0.html)). Dieser Beitrag geht tiefer als der Überblick über alternative Betriebssysteme und schaut auf Versionen, Geräte und Android-Apps.

## Die Versionen

Die Reihe 24.04 baut auf Ubuntu 24.04 LTS auf. Die erste Version 24.04-1.0 erschien am 30. September 2025 ([UBports](https://ubports.com/blog/ubports-news-1?search=ota)). Version 24.04-2.0 folgte im Juli 2026 ([Phoronix](https://www.phoronix.com/news/Ubuntu-Touch-24.04-2.0-Release)). Laut [CNX Software](https://www.cnx-software.com/?p=174466) bringt sie unter anderem:

- eine Browser-Engine, die von Chromium 87 auf 134 wechselt,
- Unterstützung für Displays mit Aussparung und abgerundeten Ecken, auf den Fairphones 4 und 5, allen Volla-Geräten und einigen Community-Geräten,
- einen Screenshot-Editor und Drucken direkt vom Gerät,
- Verschlüsselung der Nutzerdaten mit fscrypt v2 auf neueren Geräten.

Als bekanntes Problem nennt die Quelle, dass der Browser noch keine Hardware-Videodekodierung hat. Die Version braucht mehr Speicherplatz für das System, deshalb sinkt die Zahl der unterstützten Geräte. Die Projektliste nennt dort unter anderem Fairphone 4 und 5, Sony Xperia X, mehrere Xiaomi-Modelle und alle Volla-Telefone bis zum Quintus und zum Plinius.

Danach kamen 24.04-2.1 und 24.04-1.5 am 16. Oktober 2026, 24.04-2.2 und 24.04-1.6 am 25. Oktober 2026 sowie 24.04-2.3 und 24.04-1.7 am 15. Dezember 2026 ([UBports](https://ubports.com/blog/ubports-news-1)). Die Version 2.1 schloss laut [Phoronix](https://phoronix.com/news/Ubuntu-Touch-24.04-2.1) eine Sicherheitslücke: Nicht eingeschränkte Apps konnten über D-Bus die Systemdienste lomiri-download-manager und lomiri-upload-manager ansprechen, beliebige Befehle ausführen und als Root Dateien lesen. Neue Geräte waren unter anderem das Nothing Phone (1) und das Volla Tablet.

## Das Volla Phone Quintus

Das Quintus hat ein 6,78 Zoll großes AMOLED-Display mit 120 Hz, den Prozessor Dimensity 7050, 8 GB RAM, 256 GB Speicher und 5G ([Igor's Lab](https://www.igorslab.de/linux-fuers-smartphone-ubuntu-touch-macht-das-volla-phone-quintus-zum-seltenen-gegenentwurf-im-massenmarkt/), 28.03.2026). Es gibt eine Variante mit Ubuntu Touch und eine mit dem Android-basierten Volla OS. Igor's Lab nennt 719 Euro im Volla-Shop, für beide Varianten gleich. [LinuxLinks](https://linuxlinks.com/volla-phone-quintus-running-ubuntu-touch-introduction/) schreibt, Dual-Boot gebe es nur bei der Volla-OS-Variante, bei der Ubuntu-Touch-Variante nicht. Igor's Lab schreibt dagegen, Volla bewerbe Multi-Boot, bei dem Volla OS und Ubuntu Touch auf demselben Gerät liegen. Die beiden Quellen sagen also Unterschiedliches.

Die c't hat das Quintus mit Ubuntu Touch laut Igor's Lab im Alltag getestet, auf die Punkte Optik und Bedienung, App-Store, Grundausstattung und Schwächen. Ihr Urteil steht dort nicht, nur der Anriss.

## Android-Apps über Waydroid

Android-Apps laufen unter Ubuntu Touch über Waydroid, einen minimalen Android-Container ([UBports-Dokumentation](https://docs.ubports.com/userguide/dailyuse/waydroid.html)). Laut Dokumentation gilt:

- Die Einrichtung läuft über die Terminal-App oder per ADB/SSH mit dem Befehl `waydroid init`.
- Der Akkuverbrauch kann nach der Installation steigen, Waydroid lässt sich bei Nichtgebrauch manuell stoppen.
- Als Stores nennt die Seite F-Droid, Aurora Store, Obtainium und Accrescent. Updates laufen nicht automatisch.
- Nicht alle Android-Apps funktionieren. Apps, die Google Play Integrity oder SafetyNet brauchen, zum Beispiel Banking-Apps, laufen voraussichtlich nicht.

Igor's Lab nennt die App-Lage für den Massenmarkt eine Grenze, für Bastler aber keinen Ausschlussgrund.

## Was offen bleibt

Installationsanleitungen für die einzelnen Geräte stehen laut CNX Software auf [devices.ubuntu-touch.io](https://devices.ubuntu-touch.io/). Als nächsten großen Schritt nennt [Phoronix](https://www.phoronix.com/news/Ubuntu-Touch-24.04-2.0-Release) die Umstellung auf Ubuntu 26.04 LTS als Basis.

Quellen: [UBports-Blog](https://ubports.com/blog/ubports-news-1) · [Phoronix 2.0](https://www.phoronix.com/news/Ubuntu-Touch-24.04-2.0-Release) · [Phoronix 2.1](https://phoronix.com/news/Ubuntu-Touch-24.04-2.1) · [CNX Software, 28.07.2026](https://www.cnx-software.com/?p=174466) · [Igor's Lab](https://www.igorslab.de/linux-fuers-smartphone-ubuntu-touch-macht-das-volla-phone-quintus-zum-seltenen-gegenentwurf-im-massenmarkt/) · [LinuxLinks](https://linuxlinks.com/volla-phone-quintus-running-ubuntu-touch-introduction/) · [UBports-Dokumentation](https://docs.ubports.com/userguide/dailyuse/waydroid.html) · [Notebookcheck](https://www.notebookcheck.com/UBports-haelt-Ubuntu-Touch-mit-Version-24-04-1-0-lebendig.1129081.0.html)
