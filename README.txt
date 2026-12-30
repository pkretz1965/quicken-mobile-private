QUICKEN MOBILE PRIVATE – 1.0 Alpha 1
Nur künstliche Testdaten. Keine echten Finanzdateien. Keine produktive Freigabe.

INSTALLATION
1. ZIP entpacken. Neues GitHub-Repository quicken-mobile-private erstellen. Bestehendes Testrepository nicht ändern. GitHub 2FA aktivieren.
2. Die zehn Programmdateien aus dem ZIP direkt ins Repository-Hauptverzeichnis hochladen (kein umschliessender Ordner). README kann ebenfalls hochgeladen werden.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save. HTTPS verwenden.
4. Die von GitHub angezeigte Pages-Adresse auf dem iPhone in DuckDuckGo öffnen.
5. Ein separates Testpasswort mit mindestens 12 Zeichen festlegen; nicht das produktive Finanzpasswort verwenden.

TESTREIHENFOLGE
A01–A10: Daten > Selbsttests ausführen. A08 ist ein kryptografischer Negativtest; tatsächliche falsche Anmeldung separat testen.
Testdatensatz speichern und lesen. App sperren (A11), falsches und richtiges Passwort versuchen.
A12: fünf Minuten ohne Berührung warten, dann prüfen, dass erneute Anmeldung erforderlich ist. Bei Hintergrundbetrieb wird die Frist bei Rückkehr geprüft; pagehide sperrt sofort.
A13: Browser vollständig schliessen, erneut öffnen, anmelden, Testdatensatz lesen.
A14: iPhone neu starten und wiederholen.
A15: Speicherstatus und Persistenzanfrage prüfen. false ist möglich.
A16: unabhängige Netzwerkprüfung ausstehend. CSP untersagt Verbindungen aus der App, ist jedoch kein unabhängiger Nachweis.

GRENZEN
Keine Importe, keine Finanzreports, keine Backup-Wiederherstellung, keine Passwortänderung. Testpasswort verloren = Testdaten nicht wiederherstellbar. Die App hat absichtlich keine Löschfunktion. Schlüsselreferenzen werden bei Sperrung verworfen; physische Speicherbereinigung ist in JavaScript nicht garantiert. Nicht mehrere Tabs gleichzeitig verwenden. Kein Schutz gegen manipulierten Hosting-Code. Keine automatisierte iPhone-Abnahme. S01–S13 bleiben verbindlich.
