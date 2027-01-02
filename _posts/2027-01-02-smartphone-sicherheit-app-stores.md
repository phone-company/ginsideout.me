---
layout: post
title: "Smartphone-Sicherheit, Teil 2: Woher kommen die Apps?"
date: 2027-01-02 15:00:00 +0100
---

Teil 2 der Serie über Smartphone-Sicherheit. Nach dem Betriebssystem geht es um die Frage, woher die Apps kommen. Vier Quellen stehen im Mittelpunkt: der Play Store, Aurora Store, F-Droid und Obtainium. Die Fakten stammen aus den verlinkten Quellen, Stand 18.12.2026. Der Abschnitt „Mein Eindruck“ ist meine eigene Einschätzung.

## Play Store

Der Play Store ist Googles eigener Store. Unter GrapheneOS läuft er als „Sandboxed Google Play“: Man installiert Google Play services über den GrapheneOS-App-Store, dabei kommt der Play Store mit. Er läuft als normale App ohne Sonderrechte, entweder im Hauptprofil oder in einem getrennten Profil. Für Installationen und In-App-Käufe verlangt er ein Google-Konto. Updates für Apps, die er zuletzt installiert hat, laufen laut Anleitung über die automatischen Updates von Android 12 und neuer. Das Projekt empfiehlt, Alternativen ohne Play zu bevorzugen, wo sie funktionieren. Viele Banking-Apps hängen dagegen an den Play-Diensten.

[Nutzungshinweise von GrapheneOS](https://grapheneos.org/usage)

## Aurora Store

Aurora Store ist laut Projektseite ein inoffizieller, quelloffener Client für Google Play (Lizenz GPL-3.0 oder neuer). Nach Privacy Guides braucht er kein Google-Konto, keine Google Play services und kein microG. Der anonyme Zugang kann keine kostenpflichtigen Apps laden. Mit einem eigenen Google-Konto geht das, dann bekommt Google aber Einblick in die installierten Apps. Der Leitfaden im GrapheneOS-Forum nennt drei mögliche Probleme: Aurora hält sich womöglich nicht an dieselben Sicherheitsstandards wie der Play Store bei der Prüfung der Echtheit von Installationen, Apps können ihre Installationsquelle prüfen und sich verweigern, und der Play Store kann für manche Apps eine Voraussetzung sein.

[Projektseite](https://gitlab.com/AuroraOSS/AuroraStore) · [Privacy Guides](https://www.privacyguides.org/en/android/obtaining-apps/) · [GrapheneOS-Forum: App-Kompatibilität](https://discuss.grapheneos.org/d/8330-app-compatibility-with-grapheneos)

## F-Droid

F-Droid ist ein Store für freie Software. Ehrenamtliche betreiben ihn, rechtlich vertreten wird das Projekt von der Commons Conservancy Programme. Laut Projektseite braucht man kein Konto, F-Droid verfolgt nicht, was man installiert, und zeigt keine Werbung. Alle Apps sind freie Software, und sie werden vor der Aufnahme auf Sicherheitsprobleme geprüft. Winfuture nennt über 4000 Anwendungen.

Privacy Guides empfiehlt F-Droid nur für Apps, die sich auf anderem Weg nicht beschaffen lassen. Die Kritik: Apps im offiziellen Repository hinken bei Updates oft hinterher, F-Droid signiert Apps mit eigenen Schlüsseln und hat damit das letzte Vertrauen, und die Aufnahmebedingungen sind lockerer als bei Google Play, sodass dort auch alte und nicht mehr gepflegte Apps liegen. Als bessere Option nennt die Seite das Fremd-Repository IzzyOnDroid. Für seltene Fälle empfiehlt sie den schlankeren Client F-Droid Basic.

[Über F-Droid](https://f-droid.org/en/about/) · [Privacy Guides](https://www.privacyguides.org/en/android/obtaining-apps/) · [Winfuture](https://winfuture.de/news,153915.html)

## Obtainium

Obtainium installiert und aktualisiert Apps direkt von den Release-Seiten der Entwickler und meldet neue Versionen. Unterstützt werden unter anderem GitHub, GitLab, Codeberg, F-Droid, IzzyOnDroid und SourceHut, dazu mehrere Drittanbieter-Stores. Die App steht unter GPL-3.0. Das Projekt nennt eine Einschränkung: Manche Quellen werden per Web-Scraping ausgelesen, das bei Änderungen der Seite ausfallen kann. Zur Prüfung der App selbst gibt die Projektseite den Fingerabdruck des Signaturzertifikats an.

Privacy Guides führt Obtainium an erster Stelle und beschreibt automatische Updates im Hintergrund ab Android 12. Man müsse aber jede Quelle selbst einschätzen: Die APK-Seite von Signal sei unproblematisch, Drittanbieter wie Aptoide oder APKPure brächten zusätzliches Risiko. Ein Schutz bleibt: Android prüft, dass ein Update vom selben Entwickler signiert ist wie die installierte App.

[Obtainium auf GitHub](https://github.com/ImranR98/Obtainium) · [Privacy Guides](https://www.privacyguides.org/en/android/obtaining-apps/)

## Der GrapheneOS-App-Store als Basis

Der eigene Store von GrapheneOS liegt auf GitHub, läuft ab Android 12 und aktualisiert sich selbst. Er verteilt die Apps des Projekts, etwa Auditor, Kamera und PDF-Viewer. Sie sind mit dem eigenen Schlüssel des Projekts signiert, auf den Google keinen Zugriff hat. Privacy Guides empfiehlt, diese Apps dort zu holen und nicht über den Play Store. Auch Sandboxed Google Play wird über diesen Store installiert.

[Privacy Guides](https://www.privacyguides.org/en/android/obtaining-apps/) · [Nutzungshinweise von GrapheneOS](https://grapheneos.org/usage)

## Auf einen Blick

- **Play Store:** Apps, die Play-Dienste brauchen. Google-Konto nötig.
- **Aurora Store:** der Play-Katalog ohne eigenes Google-Konto. Der anonyme Zugang lädt keine Bezahl-Apps.
- **F-Droid:** Katalog für freie Software, ohne Konto, Tracking und Werbung. Updates kommen laut Privacy Guides oft verzögert.
- **Obtainium:** Apps direkt beim Entwickler, mit automatischen Update-Hinweisen. Die Qualität der Quelle muss man selbst beurteilen.

## Mein Eindruck

Aurora Store sehe ich kritisch. Für mich ist es ein Man-in-the-Middle-Programm und damit ein zusätzlicher Risikofaktor. Dazu kann man dort Betas und Apps laden, die eigentlich nicht für das eigene Land bestimmt sind. Aus diesen Gründen nutze ich es nicht.

## Offene Frage: Googles Entwicklerverifizierung

Google verlangt von Android-Entwicklern eine Registrierung, auch für Apps außerhalb des Play Store. Laut IT-Daily gilt die Verifizierung seit dem 30.09.2026 in Brasilien, Indonesien, Singapur und Thailand. Bereits installierte Apps laufen weiter, und Installationen per ADB für Entwickler sind ausgenommen. F-Droid lehnt das Programm ab und nennt es eine existenzielle Bedrohung für freie App-Stores. Google erklärt, Sideloading werde nicht verschwinden, und verweist auf ein kostenloses Konto für Hobby-Entwickler. Laut dem Beitrag von F-Droid beruft sich Google zudem auf eine Analyse, nach der Malware aus Sideloading-Quellen im Internet mehr als 50-mal so häufig vorkommt wie in Play-Apps. F-Droid sagt, sie nicht zu kennen. Laut IT-Daily befürchtet F-Droid das Aus ab 2027. Wie sich das auf GrapheneOS auswirkt, steht in diesen Quellen nicht.

[IT-Daily](https://www.it-daily.net/?p=194135) · [F-Droid, 28.10.2025](https://f-droid.org/de/2025/10/28/sideloading.html) · [Dr. Web](https://www.drweb.de/google-macht-entwicklerverifizierung-zur-pflicht-fuer-android-apps/) · [Android Authority](https://www.androidauthority.com/google-android-sideloading-claims-misleading-f-droid-3611139/)

## Als Nächstes

Weiter geht es mit Alternativen zu gängigen Apps.
