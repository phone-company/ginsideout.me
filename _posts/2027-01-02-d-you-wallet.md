---
layout: post
title: "d-you: Die staatliche Wallet, Voraussetzungen und offene Fragen zum Start"
date: 2027-01-02 11:00:00 +0100
---

Am 2. Januar 2027 soll d-you starten, die staatliche digitale Brieftasche für den Personalausweis auf dem Smartphone. Dieser Beitrag erklärt, was d-you ist, welche Smartphones die App nutzen können und was zum Start noch offen ist. Stand: 31.12.2026. Alle Angaben stammen aus den verlinkten Quellen, bei Widersprüchen steht das ausdrücklich dabei.

## Was ist d-you?

d-you ist die deutsche Umsetzung der europäischen EUDI-Wallet. Laut Bundesdigitalminister Karsten Wildberger steht das „d“ für „digital“ und „Deutschland“, das „you“ rückt die Nutzerinnen und Nutzer in den Mittelpunkt. Die Entwicklung liegt maßgeblich bei der Bundesagentur für Sprunginnovationen (SPRIND). Die App ist kostenlos und freiwillig, der Plastikausweis bleibt gültig.

Zum Start sollen sich Nutzer damit digital ausweisen können, online und vor Ort per QR-Code. Dazu kommen Nachweise wie der Führerschein, der zum Start verfügbar sein soll. Rund 40 Unternehmen und Einrichtungen machen zum Start mit, darunter Banken, Mobilfunkanbieter, Paketdienste und Städte. Laut Projektseite lassen sich damit auch Pakete und Briefe in Filialen abholen, ohne den physischen Ausweis. Nachweise werden nach Angaben der Projektseite verschlüsselt auf dem Handy gespeichert, und jede Datenanfrage muss der Nutzer freigeben. Die Einrichtung läuft über die Online-Ausweisfunktion des Personalausweises.

[web.de](https://web.de/magazine/digital/smartphone-ausweis-app-d-you-start-43064938) · [Projektseite d-you.gov.de](https://d-you.gov.de/) · [PC-Welt](https://www.pcwelt.de/?p=3232008) · [Berliner Kurier](https://www.berliner-kurier.de/article/d-you-personalausweis-smartphone-2027-10437638)

## Welche Smartphones nicht reichen

Nach Angaben von smartzone und web.de gelten diese Voraussetzungen:

- Android ab Version 14 oder iOS ab Version 26.4. Android-Geräte müssen noch Sicherheitsupdates erhalten.
- Das letzte Android-Sicherheitsupdate darf laut smartzone höchstens sieben Monate alt sein.
- Auf Android sind die Google-Play-Dienste Voraussetzung. Ein Google- oder Apple-Konto braucht man nur für den Download.
- Das Smartphone braucht NFC und eine Internetverbindung. Offline funktioniert die Wallet nicht.
- Dazu kommt ein Personalausweis oder elektronischer Aufenthaltstitel mit aktivierter Online-Funktion und sechsstelliger PIN.

Laut smartzone sind nach der offiziellen FAQ unter anderem diese Modelle ausgeschlossen: Samsung Galaxy S21, S22, S24, S24+, A54, A55, A56 sowie Xiaomi 11T und 12T. Weitere Geräte sollen nach und nach folgen. Diese Liste stammt aus smartzone. Auf der FAQ-Seite von d-you.gov.de standen beim Schreiben nur die Fragen, etwa „Welche Smartphones werden nicht unterstützt?“, die Antworten waren nicht abrufbar.

Die IT-Sicherheitsforscherin Bianca Kastl schätzt laut netzpolitik, dass 30 bis 40 Prozent der Menschen in Deutschland die Wallet wegen ihres Smartphones nicht nutzen können. Das ist eine Schätzung, keine Statistik. Zu gerooteten Geräten und alternativen Betriebssystemen wie GrapheneOS fand ich in den Quellen keine Aussage.

Bei der PIN scheitern laut Berliner Kurier viele. Die Berliner Zeitung berichtet, dass sich die PIN seit Oktober kostenlos per Brief zurücksetzen lässt, ohne Gang zum Bürgeramt. Die App ist laut PC-Welt erst ab dem 2. Januar 2027 verfügbar, und man soll nur die offiziellen Download-Links von d-you.gov.de nutzen.

[smartzone](https://www.smartzone.de/personalausweis-d-you-wallet/) · [web.de](https://web.de/magazine/digital/smartphone-ausweis-app-d-you-start-43064938) · [d-you.gov.de/faq](https://d-you.gov.de/faq) · [netzpolitik.org](https://netzpolitik.org/2026/digitale-brieftasche-dyou-von-gebrochenen-versprechen-und-faktischem-nutzungszwang/) · [Berliner Kurier](https://www.berliner-kurier.de/article/d-you-personalausweis-smartphone-2027-10437638) · [Berliner Zeitung](https://www.berliner-zeitung.de/article/10480666) · [PC-Welt](https://pcwelt.de/article/3304408/d-you-so-richten-sie-den-personalausweis-auf-dem-handy-ein-howto-anleitung.html)

## Was zum Start noch offen ist

**Aktualisierung vom 2. Januar 2027.** Laut mobiFlip und Yahoo Nachrichten ist d-you am 2. Januar 2027 im Google Play Store und im Apple App Store erschienen. Bei den nicht unterstützten Geräten berichtet Notebookcheck am 2. Januar, dass keine Galaxy-S-Modelle mehr auf der Liste stehen. Gelistet bleiben demnach die Galaxy A34, A35, A54, A55 und A56, das Xiaomi 11T und 12T sowie einzelne Redmi-, Poco- und Cubot-Modelle. Notebookcheck weist darauf hin, dass die App auf den gestrichenen Modellen nicht bestätigt funktioniert. Die vollständige Liste steht laut mobiFlip in der offiziellen FAQ und kann sich ändern.

**Sicherheitsniveau.** Das Bundesamt für Sicherheit in der Informationstechnik (BSI) hat keine Einwände gegen den Start erhoben, knüpft seine Zustimmung aber an Auflagen. Die App erreicht zunächst nur die mittlere von drei Stufen („substanziell“), nicht die höchste („hoch“). Laut t-online rechnet das BSI mit Angriffen. Kastl nennt in ihrem Vortrag die Folge: Für 20 der 63 geplanten Anwendungsfälle reicht die mittlere Stufe nicht.

**Der Vortrag auf dem Chaos Communication Congress.** Der Sicherheitsforscher Martin Tschirsich zeigte am 27. Dezember 2026 auf dem 40C3 in Hamburg zwei Angriffe, beide in der Testumgebung der Wallet. Beim „Credential Lending“ lassen sich Nachweise durch einen Wechsel des Wallet-Besitzers weitergeben. Beim „Credential Stealing“ gaben Teilnehmende einer Nutzerstudie gegen 5 Euro ihren Ausweis und ihre PIN ab, und er leitete die Daten per Relay-Angriff auf ein anderes Smartphone weiter. Tschirsich geht davon aus, dass die Angriffe auch mit der veröffentlichten App funktionieren würden.

Der Entwickler Common Codes widerspricht: Die Szenarien seien nur theoretisch skizziert und nicht praktisch demonstriert, die Produktivumgebung habe zusätzliche Schutzmechanismen, etwa die Gerätebindung. Das Bundesdigitalministerium sagt, die Erkenntnisse fließen in die laufende Sicherheitsprüfung ein. Als Hinweis an Nutzer nennt es: d-you nur aus den offiziellen App-Stores laden und nicht auf verdächtige Zahlungs- oder Verifizierungsaufforderungen reagieren.

**Fehlende Funktionen.** Laut web.de und netzpolitik fehlen zum Start die qualifizierte elektronische Unterschrift und die pseudonyme Nutzung. Bei der selektiven Offenlegung, also etwa nur „über 18“ statt des Geburtsdatums, widersprechen sich die Quellen: web.de zählt sie zu den fehlenden Funktionen, die Projektseite nennt sie als Datenschutzmerkmal.

**Weitere Einschränkungen laut web.de.** Im Ausland funktioniert die Wallet vorerst nicht. Private Unternehmen müssen sie erst ab dem 24. Dezember 2027 akzeptieren. Bei vergessener Wallet-PIN oder einem Gerätewechsel muss die Wallet neu eingerichtet werden. Den Löschschlüssel für die Fernlöschung bei Verlust sollte man getrennt vom Smartphone aufbewahren. Nach dem Berliner Kurier soll die App anfangs nicht aktiv beworben werden, um zunächst Rückmeldungen zu sammeln.

**Kritik.** Kastl bezeichnet d-you laut Tagesspiegel als bislang keine Wallet, sondern „einfach nur eine sehr teure App“. Sie spricht außerdem von einem „faktischen Nutzungsdruck“, etwa durch Alterskontrollen im Internet. Der Verbraucherzentrale Bundesverband kritisiert, dass die pseudonyme Nutzung nicht von Anfang an verfügbar ist.

[mobiFlip, 2.1.2027](https://www.mobiflip.de/d-you-deutschlands-digitaler-ausweis-ist-ab-sofort-verfuegbar/) · [Notebookcheck, 2.1.2027](https://www.notebookcheck.net/Germany-s-d-you-app-is-out-Galaxy-S22-and-S24-off-the-block-list.1494382.0.html) · [Yahoo Nachrichten, 2.1.2027](https://de.nachrichten.yahoo.com/digitaler-perso-neue-bundes-app-083000348.html) · [t-online](https://www.t-online.de/digital/aktuelles/id_101590700/-d-you-app-bsi-rechnet-mit-cyber-angriffen-auf-die-digitale-brieftasche-.html) · [netzpolitik.org: Vortrag von Tschirsich](https://netzpolitik.org/2026/sicherheitsforscher-warnt-kriminelle-koennen-digitale-brieftasche-d-you-kapern/) · [netzpolitik.org: Kritik von Kastl](https://netzpolitik.org/2026/digitale-brieftasche-dyou-von-gebrochenen-versprechen-und-faktischem-nutzungszwang/) · [web.de](https://web.de/magazine/digital/smartphone-ausweis-app-d-you-start-43064938) · [Tagesspiegel](https://www.tagesspiegel.de/wirtschaft/sicherheitslucken-bei-digitaler-brieftasche-d-you-zieht-wildbergers-ministerium-noch-die-reissleine-16462142.html) · [Berliner Kurier](https://www.berliner-kurier.de/article/d-you-personalausweis-smartphone-2027-10437638)

## Mehr zu 2027

Weitere Neuerungen des Jahres stehen im Beitrag [Was ändert sich 2027?](/2027/01/aenderungen-2027/).
