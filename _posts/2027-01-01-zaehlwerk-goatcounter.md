---
layout: post
title: "Das Zählwerk: Wie viele Menschen lesen diesen Blog?"
date: 2027-01-01 16:21:00 +0100
---

<img src="/assets/bilder/zaehlwerk.png" alt="Schwarzes Bild mit dem Wort Zählwerk in Punktschrift und einem Pixel-Balkendiagramm, darüber die Frage, wie viele Menschen diesen Blog lesen" width="1280" height="720">

Am 1.1.2027 hat dieser Blog ein Zählwerk bekommen. Ich wollte wissen, wie viele Menschen die Seiten lesen. Hier steht, was eingebaut wurde, was gezählt wird und was das für die Seite bedeutet. Die Angaben zum Dienst stammen aus den verlinkten Quellen.

## Was wurde eingebaut?

Ein kleines Skript des Dienstes GoatCounter. Es meldet bei jedem Seitenaufruf, welche Seite geladen wurde, dazu kommen Angaben wie Herkunftsseite, Browser und Bildschirmgröße. GoatCounter ist laut Projektseite ein Open-Source-Analysedienst, den es als kostenlosen, spendenfinanzierten Hosting-Dienst oder zum Selbstbetreiben gibt. Der Hosting-Dienst ist für vernünftige öffentliche Nutzung kostenlos, eine persönliche Seite ist ausdrücklich in Ordnung.

[GoatCounter](https://goatcounter.com/) · [GoatCounter auf GitHub](https://github.com/anarcat/goatcounter)

## Warum GoatCounter?

Weil der Dienst auf Cookies verzichtet. Laut README verfolgt er Besucher nicht mit eindeutigen Kennungen und braucht keinen DSGVO-Hinweis. Wiederkehrende Besuche erkennt er ohne Cookies über einen nicht identifizierbaren Hash. Außerdem behält er nützliche Statistiken wie Browser, Standort und Bildschirmgröße und erfasst, von welchen Seiten Besucher kommen.

[GoatCounter, README](https://raw.githubusercontent.com/arp242/goatcounter/master/README.md)

## Was genau wird gezählt?

GoatCounter zählt Besuche und nicht jeden einzelnen Seitenaufruf. Als Besuch gilt, wenn jemand eine Seite zum ersten Mal lädt. Wer dieselbe Seite neu lädt oder nach einem Abstecher wieder öffnet, zählt nur einmal. Eine Sitzung erkennt der Dienst laut einer Beschreibung bei iTechGuides über eine Zuordnung aus Seite, IP-Adresse und Browserkennung, die bis zu acht Stunden im Arbeitsspeicher liegt.

[GoatCounter, Sitzungen und Besucher](https://www.goatcounter.com/help/sessions) · [iTechGuides](https://www.itechguides.com/?p=889318)

## Was ändert sich an der Seite?

Zwei Dinge, beide stehen auch auf der Datenschutzseite:

- **Sicherheitsrichtlinie:** Die Seite erlaubt Fremdcode nur von zwei Adressen. GoatCounter nennt dafür genau zwei Einträge: einen für das Skript von gc.zgo.at und einen für die Adresse, an die die Seitenaufrufe gesendet werden.
- **Datenschutzseite:** Bisher stand dort, dass die Seite keine Analysewerkzeuge nutzt und nichts von anderen Anbietern nachlädt. Das stimmt mit dem Zähler nicht mehr, deshalb gibt es einen eigenen Abschnitt zur Reichweitenmessung.

Beim Aufruf erhält GoatCounter technisch bedingt die IP-Adresse des Besuchers. Das steht so auch auf der Datenschutzseite.

[GoatCounter, Sicherheitsrichtlinie](https://www.goatcounter.com/help/csp) · [Datenschutz](/datenschutz/)

## Grenzen

- Wer einen Werbeblocker nutzt, wird unter Umständen nicht mitgezählt. iTechGuides weist darauf hin, dass Werbeblocker die Erfassung beeinflussen können.
- Es gibt auch eine Variante ohne JavaScript, ein winziges Bild als Zählpixel. Sie erfasst laut Dokumentation weder Herkunftsseite noch Bildschirmgröße und kann mehr Bot-Aufrufe mitzählen. Ich habe deshalb die Skript-Variante genommen.
- Die Zahlen zeigen Besuche, keine Personen. Auch wer den Blog jeden Tag liest, taucht nur als Besuche auf.

[GoatCounter, Zählpixel](https://www.goatcounter.com/help/pixel) · [iTechGuides](https://www.itechguides.com/?p=889318)
