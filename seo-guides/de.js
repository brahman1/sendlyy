// German guide content — hand-written per guide (not machine-generic).
const updatedAt = '2026-12-04';

module.exports = {
  '/transfert-fichier-iphone-vers-pc': {
    updatedAt,
    eyebrow: 'iPhone → PC',
    title: 'Dateien vom iPhone auf den PC übertragen – ohne Kabel',
    heading: 'Dateien vom iPhone auf den PC übertragen, ohne Kabel und ohne iTunes',
    description: 'PDFs, Dokumente und Downloads vom iPhone direkt auf den Windows-PC senden: im Browser, per QR-Code oder 6-stelligem Code, ohne Kabel, iTunes oder Konto.',
    lead: 'Ein PDF aus der Dateien-App, ein heruntergeladener Vertrag oder eine Sprachnotiz soll schnell auf den PC? Mit Sendlyy öffnest du auf beiden Geräten eine Webseite, verbindest sie über einen QR-Code und schickst die Dateien direkt vom iPhone an den Browser des PCs. Du brauchst dafür weder iTunes noch ein USB-Kabel noch ein Konto – nur beide Geräte im selben WLAN.',
    steps: [
      ['Am PC „Empfangen“ wählen', 'Öffne Sendlyy im Browser deines PCs und klicke auf „Empfangen“. Es erscheinen ein QR-Code und ein temporärer 6-stelliger Code. Lass diese Seite geöffnet, solange du überträgst.'],
      ['Mit dem iPhone verbinden', 'Richte die Kamera des iPhones auf den QR-Code und tippe auf den angezeigten Link, damit sich die Seite in Safari öffnet. Alternativ öffnest du Sendlyy auf dem iPhone, tippst auf „Senden“ und gibst den Code vom PC ein.'],
      ['Dateien auswählen und senden', 'Tippe auf „Dateien auswählen“. iOS bietet dir dann die Fotomediathek oder die Dateien-App an. Wähle eine oder mehrere Dateien und tippe auf „Senden“.'],
      ['Am PC herunterladen', 'Jede empfangene Datei erscheint auf der PC-Seite mit einem Button „Herunterladen“. Bei mehreren Dateien lädt „Alle herunterladen“ sie gesammelt als ZIP herunter.']
    ],
    sections: [
      {
        title: 'Dokumente aus der Dateien-App versenden',
        paragraphs: [
          'Für Dokumente ist die Option „Durchsuchen“ bzw. die Dateien-App im iOS-Auswahldialog entscheidend. Dort findest du alles, was lokal auf dem iPhone, in „Downloads“ oder in einem eingebundenen Speicherort liegt. Liegt eine Datei nur in der Cloud, lädt iOS sie beim Auswählen normalerweise erst herunter – das kann einen Moment dauern.',
          'Die Datei kommt in ihrem ursprünglichen Format an. Sendlyy wandelt nichts um und komprimiert nichts.'
        ],
        bullets: ['PDFs, Word-, Excel- und Pages-Dokumente', 'ZIP-Archive und andere Downloads', 'Sprachmemos und Audiodateien, sofern sie in der Dateien-App liegen', 'Bildschirmfotos und Videos aus der Fotomediathek']
      },
      {
        title: 'Wo landen die Dateien unter Windows?',
        paragraphs: [
          'Solange die Dateien nur auf der Empfangsseite angezeigt werden, sind sie noch nicht dauerhaft auf deinem PC gespeichert. Erst „Herunterladen“ oder „Alle herunterladen“ legt sie ab – meist im Ordner „Downloads“, je nachdem, wie dein Browser eingestellt ist.',
          'Fragt der Browser, ob die Seite mehrere Dateien herunterladen darf, bestätige das. Prüfe vor dem Schließen der Seite, ob alles angekommen ist: Sendlyy speichert nichts und hat keinen Verlauf.'
        ]
      },
      {
        title: 'Warum iPhone und PC kein Kabel brauchen',
        paragraphs: [
          'Die Verbindung läuft über WebRTC, eine Technik, die in modernen Browsern eingebaut ist. Die Dateien wandern verschlüsselt direkt vom iPhone zum PC. Der Sendlyy-Server sorgt nur dafür, dass sich die beiden Geräte finden; die Dateien selbst speichert er nicht.',
          'Das heißt aber auch: Beide Geräte müssen gleichzeitig online sein und sich im lokalen Netzwerk erreichen können. Ein Relay-Server, der Daten über das Internet umleitet, wird nicht verwendet.'
        ]
      },
      {
        title: 'Wenn das iPhone keine Verbindung bekommt',
        paragraphs: [
          'Prüfe zuerst, ob iPhone und PC wirklich im selben WLAN sind und das iPhone nicht über Mobilfunk läuft. Gäste- oder Firmennetze isolieren Geräte oft voneinander. Auch ein VPN oder iCloud Privat-Relay kann stören. Wenn keine direkte Verbindung möglich ist, zeigt Sendlyy einen Hilfebildschirm mit genau diesen Tipps und einem Button „Erneut versuchen“.'
        ],
        links: [{ label: 'Verbindungsprobleme beheben', href: '/de/depannage-connexion-webrtc' }]
      },
      {
        title: 'Für Fotos gibt es einen eigenen Leitfaden',
        paragraphs: [
          'Geht es dir vor allem um Bilder aus der Fotomediathek, findest du im Foto-Leitfaden Hinweise zu HEIC, Vorschau und großen Auswahlen.'
        ],
        links: [{ label: 'iPhone-Fotos auf den PC übertragen', href: '/de/transfert-photo-iphone-pc' }]
      }
    ],
    faq: [
      ['Muss ich iTunes oder eine App installieren?', 'Nein. Auf dem iPhone reicht Safari, auf dem PC ein aktueller Browser wie Chrome, Edge oder Firefox.'],
      ['Kann ich mehrere Dateien auf einmal senden?', 'Ja. Wähle mehrere Dateien aus oder füge über „+ Weitere Dateien hinzufügen“ weitere hinzu. Am PC fasst „Alle herunterladen“ sie in einer ZIP-Datei zusammen.'],
      ['Werden meine Dateien auf einem Server gespeichert?', 'Nein. Die Dateien gehen direkt verschlüsselt von Gerät zu Gerät. Der Server vermittelt nur den Verbindungsaufbau.'],
      ['Wie lange ist der Code gültig?', 'Eine Sitzung läuft nach 15 Minuten ab. Danach klickst du am PC einfach erneut auf „Empfangen“ und erhältst einen neuen Code.'],
      ['Funktioniert das auch mit einem Mac?', 'Ja, der Ablauf ist im Browser identisch. Zwischen Apple-Geräten ist AirDrop allerdings meist der bequemere Weg.']
    ]
  },

  '/transfert-photo-iphone-pc': {
    updatedAt,
    eyebrow: 'iPhone-Fotos → PC',
    title: 'iPhone-Fotos auf den PC übertragen – ohne iTunes',
    heading: 'Fotos vom iPhone auf den PC übertragen, ohne iTunes und ohne Kabel',
    description: 'iPhone-Fotos ohne iTunes und Kabel auf den Windows-PC holen: QR-Code scannen, Bilder auswählen, Vorschau prüfen und im Originalformat herunterladen.',
    lead: 'Du willst ein paar Urlaubsbilder oder Screenshots am PC bearbeiten, ohne sie dir per E-Mail zu schicken oder iTunes zu installieren? Mit Sendlyy wählst du die Fotos auf dem iPhone aus und empfängst sie im Browser des PCs. Beide Geräte müssen nur im selben WLAN sein; ein Konto oder ein Lightning- bzw. USB-C-Kabel brauchst du nicht.',
    steps: [
      ['PC als Empfänger starten', 'Öffne Sendlyy am PC und klicke auf „Empfangen“. Die Seite zeigt einen QR-Code und einen 6-stelligen Code.'],
      ['QR-Code mit der iPhone-Kamera scannen', 'Öffne die Kamera, richte sie auf den QR-Code und tippe auf den Link. Ohne Scan geht es auch: Sendlyy auf dem iPhone öffnen, „Senden“ wählen und den Code eintippen.'],
      ['Fotos auswählen und senden', 'Tippe auf „Dateien auswählen“, wähle in der Fotomediathek die gewünschten Bilder oder Videos aus und tippe auf „Senden“. Lass Safari dabei im Vordergrund.'],
      ['Vorschau prüfen und speichern', 'Am PC erscheinen die Bilder mit Vorschau, sofern der Browser das Format anzeigen kann. Mit „Herunterladen“ oder „Alle herunterladen“ (ZIP) speicherst du sie.']
    ],
    sections: [
      {
        title: 'HEIC oder JPG: was am PC ankommt',
        paragraphs: [
          'Sendlyy komprimiert und konvertiert nicht. Welches Format ankommt, entscheidet der Auswahldialog von iOS: Je nach Einstellung unter „Kamera > Formate“ und je nach Art der Auswahl liefert das iPhone HEIC oder bereits ein kompatibleres Format. Verlasse dich deshalb nicht darauf, dass du immer exakt die Originaldatei der Mediathek bekommst.',
          'Kommt eine HEIC-Datei an, zeigt der Browser möglicherweise keine Vorschau – die Datei ist trotzdem vollständig. Ob sie sich unter Windows öffnen lässt, hängt von deiner Bildanzeige und den installierten Erweiterungen ab.'
        ]
      },
      {
        title: 'Viele Fotos auf einmal übertragen',
        paragraphs: [
          'Teste zuerst mit einem einzigen Bild. Klappt das, kannst du größere Auswahlen senden. Wie lange es dauert, hängt vor allem von der Dateigröße und deinem WLAN ab.',
          'Bei sehr vielen Bildern lohnt es sich, in mehreren Durchgängen zu senden, etwa nach Datum oder Album. Bricht ein Durchgang ab, musst du dann nur diesen Teil wiederholen. Über „+ Weitere Dateien hinzufügen“ kannst du die Auswahl vor dem Senden noch ergänzen.'
        ],
        bullets: ['Automatische Sperre des iPhones während der Übertragung hinauszögern', 'Safari nicht verlassen, keine andere App öffnen', 'In der Nähe des Routers bleiben', 'Am PC genug freien Speicherplatz einplanen']
      },
      {
        title: 'Live Photos, Videos und Screenshots',
        paragraphs: [
          'Videos und Bildschirmfotos lassen sich genauso auswählen wie normale Fotos. Bei Live Photos und bearbeiteten Bildern bestimmt iOS, welche Datei an den Browser übergeben wird; meist ist das das Standbild. Wenn dir die bewegte Variante wichtig ist, prüfe das Ergebnis am PC mit einem Testbild.'
        ]
      },
      {
        title: 'Fotoübertragung bricht ab oder startet nicht',
        paragraphs: [
          'Ist der Code abgelaufen (nach 15 Minuten), erstellst du am PC mit „Empfangen“ eine neue Sitzung. Wenn iPhone und PC sich nicht finden, zeigt Sendlyy einen Hilfebildschirm: gleiches WLAN prüfen, bei Gäste-WLAN den persönlichen Hotspot des iPhones nutzen, VPN und iCloud Privat-Relay vorübergehend ausschalten.'
        ],
        links: [{ label: 'Hilfe bei Verbindungsproblemen', href: '/de/depannage-connexion-webrtc' }]
      },
      {
        title: 'Kein Ersatz für ein Foto-Backup',
        paragraphs: [
          'Sendlyy eignet sich für gezielte Übertragungen. Es sichert nicht automatisch deine ganze Mediathek und speichert nichts, das du später wieder abrufen könntest. Für ein vollständiges Backup nutzt du besser eine dafür gedachte Lösung. Für Dokumente statt Fotos gibt es einen eigenen Leitfaden.'
        ],
        links: [{ label: 'Dateien vom iPhone auf den PC', href: '/de/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['Wird die Bildqualität reduziert?', 'Nein. Sendlyy überträgt die Datei, die iOS bereitstellt, ohne eigene Komprimierung.'],
      ['Brauche ich iTunes oder die Apple-Geräte-App?', 'Nein. Die Übertragung läuft komplett in den Browsern der beiden Geräte.'],
      ['Liegen meine Fotos danach in einer Cloud?', 'Nein. Die Bilder gehen direkt per WebRTC vom iPhone zum PC und werden nirgends zwischengespeichert.'],
      ['Warum soll Safari geöffnet bleiben?', 'Wechselst du die App oder sperrst das iPhone, kann iOS die Seite pausieren und die Übertragung unterbrechen.'],
      ['Geht das auch, wenn der PC in einem anderen Netzwerk ist?', 'Nicht zuverlässig. Sendlyy nutzt keinen Relay-Server, beide Geräte müssen sich im lokalen Netzwerk erreichen.'],
      ['Kann ich die Fotos direkt in einen bestimmten Ordner speichern?', 'Das entscheidet dein Browser. Stellst du dort ein, dass er vor jedem Download nach dem Speicherort fragt, kannst du einen Ordner wie „Bilder“ wählen.']
    ]
  },

  '/transfert-fichier-android-pc': {
    updatedAt,
    eyebrow: 'Android → PC',
    title: 'Dateien von Android auf den PC übertragen – kabellos',
    heading: 'Dateien von Android auf den PC übertragen, ohne Kabel und ohne App',
    description: 'Fotos, Videos und Dokumente vom Android-Handy auf den PC senden: im Browser, per QR-Code, ohne USB-Kabel, Bluetooth oder zusätzliche App.',
    lead: 'Das USB-Kabel ist nicht zur Hand oder der PC erkennt das Handy nicht im Dateiübertragungsmodus? Mit Sendlyy schickst du Fotos, Videos und Dokumente direkt aus Chrome oder einem anderen aktuellen Android-Browser an den PC. Es gibt keine App zu installieren und kein Konto anzulegen; beide Geräte müssen nur im selben WLAN sein.',
    steps: [
      ['Am PC „Empfangen“ klicken', 'Öffne Sendlyy im Browser des PCs und wähle „Empfangen“. Ein QR-Code und ein 6-stelliger Code erscheinen.'],
      ['QR-Code mit dem Android-Handy scannen', 'Nutze die Kamera-App oder Google Lens, um den QR-Code zu scannen, und öffne den Link im Browser. Oder öffne Sendlyy auf dem Handy, tippe auf „Senden“ und gib den Code ein.'],
      ['Dateien auswählen und senden', 'Tippe auf „Dateien auswählen“. Android zeigt dir die Galerie oder den Dateimanager. Markiere die Dateien und tippe auf „Senden“.'],
      ['Am PC speichern', 'Lade jede Datei mit „Herunterladen“ herunter oder alle zusammen als ZIP mit „Alle herunterladen“.']
    ],
    sections: [
      {
        title: 'Galerie, Downloads und Dokumente auswählen',
        paragraphs: [
          'Welche Ordner du siehst, hängt von deiner Android-Version und dem Hersteller ab. Samsung, Pixel, Xiaomi und andere zeigen unterschiedliche Auswahldialoge, enthalten aber meist „Bilder“, „Videos“, „Downloads“ und „Dokumente“. Tippe lange auf eine Datei, um mehrere zu markieren.',
          'Fotos aus Google Fotos, die nur in der Cloud liegen, muss Android beim Auswählen eventuell erst herunterladen. Auf dem PC kommt jede Datei in ihrem ursprünglichen Format an, ohne Komprimierung durch Sendlyy. Bilder, die der Browser anzeigen kann, erscheinen mit Vorschau.'
        ],
        bullets: ['Fotos, Screenshots und Videos', 'PDFs und Office-Dokumente', 'APK-Dateien, ZIP-Archive und Downloads', 'Sprachaufnahmen und Musikdateien']
      },
      {
        title: 'Vergleich mit USB-Kabel, Quick Share und Smartphone-Link',
        paragraphs: [
          'Ein USB-Kabel ist für große Datenmengen weiterhin eine solide Wahl, setzt aber den richtigen USB-Modus und ein passendes Kabel voraus. Quick Share und Microsofts Smartphone-Link sind gute Lösungen, benötigen aber je nach Gerät Einrichtung, App oder Konto.',
          'Sendlyy ist die Variante für zwischendurch: Webseite öffnen, scannen, senden. Das ist praktisch an einem fremden PC, auf dem du nichts installieren oder dich nicht anmelden willst. Dafür müssen beide Geräte gleichzeitig online und im selben lokalen Netzwerk sein, und es gibt keine dauerhafte Kopplung oder automatische Synchronisierung.'
        ]
      },
      {
        title: 'Energiesparmodus und Hintergrund-Pausen',
        paragraphs: [
          'Android beendet oder pausiert Browser-Tabs im Hintergrund gern, besonders bei aktivem Energiesparmodus. Lass den Browser während der Übertragung geöffnet und das Display an. Wechselst du kurz in eine andere App, zeigt Sendlyy einen Pausenhinweis und setzt nach der Rückkehr fort – verlassen solltest du dich darauf bei großen Dateien aber nicht.'
        ]
      },
      {
        title: 'Android und PC finden sich nicht',
        paragraphs: [
          'Meist liegt es am Netzwerk: Das Handy hängt im Mobilfunknetz, der PC im WLAN, oder ein Gäste-WLAN isoliert die Geräte. Aktiviere in diesem Fall den Hotspot des Handys und verbinde den PC damit – die Übertragung bleibt lokal. Auch ein VPN-Dienst auf dem Handy kann die direkte Verbindung verhindern.'
        ],
        links: [{ label: 'Verbindungsprobleme Schritt für Schritt lösen', href: '/de/depannage-connexion-webrtc' }]
      },
      {
        title: 'Auch in die andere Richtung möglich',
        paragraphs: [
          'Willst du Dateien vom PC auf das Android-Handy schicken, tauschst du einfach die Rollen: Das Handy wählt „Empfangen“, der PC „Senden“. Am PC tippst du dann den 6-stelligen Code ein, den das Handy anzeigt, statt einen QR-Code zu scannen.'
        ],
        links: [{ label: 'Dateien vom PC aufs Handy senden', href: '/de/transfert-fichier-pc-telephone' }]
      }
    ],
    faq: [
      ['Muss Bluetooth eingeschaltet sein?', 'Nein. Sendlyy nutzt die Netzwerkverbindung des Browsers über WLAN, nicht Bluetooth.'],
      ['Welcher Browser funktioniert auf Android?', 'Chrome sowie andere aktuelle Browser mit WebRTC-Unterstützung, etwa Samsung Internet, Firefox oder Edge.'],
      ['Werden Fotos verkleinert?', 'Nein. Die Datei wird ohne Komprimierung im Originalformat übertragen.'],
      ['Gibt es eine Größenbeschränkung?', 'Sendlyy setzt kein eigenes Limit. Bei sehr großen Dateien zählen ein stabiles WLAN, genug Speicherplatz und ein Display, das an bleibt.'],
      ['Klappt das mit einem Mac oder Linux-PC?', 'Ja, solange dort ein aktueller Browser läuft. Der Ablauf ist derselbe.'],
      ['Wo finde ich die Dateien danach am PC?', 'Nach „Herunterladen“ legt der Browser sie im eingestellten Download-Ordner ab, unter Windows meist „Downloads“. Solange du nicht herunterlädst, sind sie nur auf der Empfangsseite sichtbar.']
    ]
  },

  '/alternative-airdrop-windows': {
    updatedAt,
    eyebrow: 'AirDrop-Alternative',
    title: 'AirDrop-Alternative für Windows und Android',
    heading: 'Eine AirDrop-Alternative für Windows, Android und iPhone',
    description: 'AirDrop gibt es nur bei Apple. Mit Sendlyy schickst du Dateien im Browser zwischen iPhone, Android, Windows und Mac – per QR-Code und ohne Konto.',
    lead: 'AirDrop ist praktisch, solange alle Geräte von Apple sind. Sobald ein Windows-PC oder ein Android-Handy beteiligt ist, fehlt diese Funktion. Sendlyy schließt die Lücke im Browser: Ein Gerät empfängt, das andere scannt einen QR-Code und schickt Fotos, Dateien oder Text direkt über das lokale Netzwerk.',
    steps: [
      ['Empfänger öffnen', 'Öffne Sendlyy auf dem Gerät, das die Dateien bekommen soll – PC, Mac oder Handy – und wähle „Empfangen“.'],
      ['Zweites Gerät verbinden', 'Scanne den QR-Code mit dem anderen Gerät oder öffne dort Sendlyy, wähle „Senden“ und gib den 6-stelligen Code ein.'],
      ['Dateien oder Text senden', 'Wähle Dateien aus oder füge einen Text hinzu und tippe auf „Senden“. Lass beide Seiten geöffnet, bis die Übertragung abgeschlossen ist.'],
      ['Beim Empfänger speichern', 'Jede Datei erscheint mit einem Button „Herunterladen“, bei mehreren Dateien zusätzlich „Alle herunterladen“ als ZIP. Text wird mit einem „Kopieren“-Button angezeigt.']
    ],
    sections: [
      {
        title: 'Was AirDrop kann und was Sendlyy anders macht',
        paragraphs: [
          'AirDrop ist ins Betriebssystem integriert, funktioniert ohne Browser und nutzt Bluetooth und WLAN, um Apple-Geräte in der Nähe zu finden. Zwischen iPhone, iPad und Mac bleibt es die naheliegende Wahl.',
          'Sendlyy erkennt keine Geräte automatisch. Stattdessen verbindest du zwei Browser gezielt per QR-Code oder Code. Dafür ist es egal, von welchem Hersteller die Geräte sind.'
        ],
        bullets: ['AirDrop: nur Apple-Geräte, im System eingebaut', 'Sendlyy: jedes Gerät mit aktuellem Browser', 'AirDrop: Geräte erscheinen automatisch in der Nähe', 'Sendlyy: Verbindung per QR-Code, kein Konto nötig']
      },
      {
        title: 'Typische Kombinationen ohne AirDrop',
        paragraphs: [
          'Sendlyy hilft überall dort, wo die Systeme nicht zusammenpassen. Die Rollen sind immer gleich: Wer empfängt, wählt „Empfangen“, wer sendet, „Senden“.',
          'Zeigt ein Handy den QR-Code und soll ein PC senden, tippst du am PC einfach den 6-stelligen Code ein. Umgekehrt scannt das Handy den QR-Code auf dem PC-Bildschirm mit der Kamera.'
        ],
        bullets: ['iPhone → Windows-PC', 'Android-Handy → Mac', 'Windows-PC → iPhone oder Android', 'Android ↔ iPhone', 'Windows-Laptop ↔ Windows-Laptop']
      },
      {
        title: 'Und Quick Share oder Smartphone-Link?',
        paragraphs: [
          'Quick Share verbindet Android-Geräte und Windows-PCs, Smartphone-Link koppelt ein Handy dauerhaft mit Windows. Beide sind nützlich, setzen aber je nach Gerät eine App, ein Konto oder eine Einrichtung voraus und decken das iPhone nur eingeschränkt ab. Sendlyy ist dagegen für spontane Einzelübertragungen gedacht, ohne dauerhafte Kopplung.'
        ]
      },
      {
        title: 'Grenzen der Browser-Lösung',
        paragraphs: [
          'Beide Geräte müssen gleichzeitig online sein und sich im lokalen Netzwerk erreichen können. Sendlyy nutzt keinen Relay-Server; in Gäste- oder Firmennetzen kann die direkte Verbindung deshalb blockiert sein. Ist der Empfänger nicht verfügbar, sind E-Mail oder ein Cloud-Link die passendere Wahl. Und für ein vollständiges Backup oder den Umzug auf ein neues Gerät ist Sendlyy ebenfalls nicht gedacht.'
        ],
        links: [{ label: 'Wenn die Verbindung scheitert', href: '/de/depannage-connexion-webrtc' }]
      },
      {
        title: 'Kein öffentlicher Download-Link',
        paragraphs: [
          'Anders als bei Filehostern entsteht kein dauerhafter Link zu einer gespeicherten Kopie. Die Sitzung läuft nach 15 Minuten ab, und die Dateien liegen nur auf den beiden beteiligten Geräten.',
          'Die Übertragung selbst ist über WebRTC verschlüsselt. Der Sendlyy-Server hilft den Geräten nur, sich zu finden, und bekommt die Dateien nicht zu sehen. Wie bei AirDrop gilt trotzdem: Verbinde dich nur mit Geräten, die du kennst, und gib den Code nicht an Fremde weiter.'
        ],
        links: [{ label: 'iPhone-Dateien auf den PC', href: '/de/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['Ersetzt Sendlyy AirDrop vollständig?', 'Nein. Sendlyy deckt die direkte Übertragung von Dateien und Text ab, vor allem zwischen unterschiedlichen Systemen. Funktionen wie die automatische Geräteerkennung bietet es nicht.'],
      ['Läuft Sendlyy unter Windows 11 und Windows 10?', 'Ja, mit einem aktuellen Browser wie Edge, Chrome oder Firefox.'],
      ['Muss ich ein Konto erstellen?', 'Nein. Die Sitzungen sind temporär und brauchen keine Anmeldung.'],
      ['Funktioniert es zwischen zwei Handys?', 'Ja. Ein Handy wählt „Empfangen“, das andere scannt den QR-Code und sendet.'],
      ['Werden Fotos wie bei manchen Messengern verkleinert?', 'Nein. Sendlyy komprimiert nicht; die Datei kommt im ursprünglichen Format an, eine HEIC-Datei bleibt also HEIC.'],
      ['Geht das auch ohne Internet?', 'Für den Verbindungsaufbau brauchen beide Geräte kurz Zugang zum Sendlyy-Server. Die Dateien selbst laufen danach direkt im lokalen Netzwerk.']
    ]
  },

  '/transfert-fichier-pc-telephone': {
    updatedAt,
    eyebrow: 'PC → Handy',
    title: 'Dateien vom PC aufs Handy übertragen – ohne Kabel',
    heading: 'Dateien vom PC aufs Handy übertragen, ohne Kabel und ohne Cloud',
    description: 'Dokumente, Bilder und PDFs vom PC aufs iPhone oder Android-Handy senden: Handy empfängt, PC sendet – im Browser, ohne Kabel, App oder Konto.',
    lead: 'Eine Bordkarte, ein Konzertticket als PDF oder ein Bild vom PC soll aufs Handy? Statt dir selbst eine E-Mail zu schreiben, öffnest du Sendlyy auf beiden Geräten. Wichtig ist nur die Rollenverteilung: Das Handy empfängt, der PC sendet. Der Rest läuft im Browser über das gemeinsame WLAN.',
    steps: [
      ['Auf dem Handy „Empfangen“ wählen', 'Öffne Sendlyy im Browser des Handys und tippe auf „Empfangen“. Das Handy zeigt einen QR-Code und einen 6-stelligen Code an.'],
      ['Am PC den Code eingeben', 'Öffne Sendlyy am PC, klicke auf „Senden“ und tippe den 6-stelligen Code vom Handydisplay ein. Den QR-Code musst du dafür nicht scannen.'],
      ['Dateien am PC auswählen und senden', 'Klicke auf „Dateien auswählen“, markiere die gewünschten Dateien und klicke auf „Senden“.'],
      ['Auf dem Handy speichern', 'Tippe auf dem Handy bei jeder Datei auf „Herunterladen“ oder bei mehreren auf „Alle herunterladen“.']
    ],
    sections: [
      {
        title: 'Warum der Code hier praktischer ist als der QR-Code',
        paragraphs: [
          'Bei dieser Richtung zeigt das Handy den QR-Code an, und ein PC hat meist keine Kamera, die man bequem darauf richten kann. Deshalb ist der 6-stellige Code der einfachste Weg. Achte darauf, den Code der aktuellen Sitzung zu verwenden; nach 15 Minuten läuft er ab.',
          'Alternativ kannst du den Link der Sitzung nutzen, falls du ihn auf anderem Weg zum PC bringst. In der Praxis ist das Abtippen der sechs Ziffern aber fast immer schneller.'
        ]
      },
      {
        title: 'Wo das Handy die Dateien ablegt',
        paragraphs: [
          'Auf Android landen heruntergeladene Dateien in der Regel im Ordner „Downloads“, erreichbar über die App „Dateien“ oder den Dateimanager des Herstellers. Auf dem iPhone fragt Safari beim Download nach und legt die Datei standardmäßig in der Dateien-App unter „Downloads“ ab.',
          'Ein Bild, das du in der Fotos-App sehen willst, musst du auf dem iPhone deshalb meist noch aus der Dateien-App über „Teilen > Bild sichern“ in die Mediathek übernehmen.'
        ]
      },
      {
        title: 'Was sich zum Senden an das Handy eignet',
        paragraphs: [
          'Sendlyy überträgt jede Datei, die dein PC auswählen kann. Ob das Handy sie anschließend öffnen kann, hängt von den installierten Apps ab. Achte bei großen Videos oder Archiven darauf, dass auf dem Handy genug Speicher frei ist, denn der Download landet vollständig auf dem Gerät.'
        ],
        bullets: ['PDFs wie Tickets, Rechnungen oder Formulare', 'Fotos und bearbeitete Bilder', 'Musik- und Videodateien', 'ZIP-Archive (auf dem Handy mit der Dateien-App entpacken)']
      },
      {
        title: 'Das Handy bleibt beim Empfangen aktiv',
        paragraphs: [
          'Diesmal ist das Handy der Empfänger. Sperrst du es oder wechselst die App, kann der Browser die Seite pausieren. Lass das Display an, bis alle Dateien angekommen und gespeichert sind. Finden sich PC und Handy gar nicht, hilft oft der Hotspot des Handys, mit dem sich der PC verbindet.'
        ],
        links: [{ label: 'Verbindungsprobleme beheben', href: '/de/depannage-connexion-webrtc' }]
      },
      {
        title: 'Die umgekehrte Richtung',
        paragraphs: [
          'Für Fotos und Dateien vom Handy zum PC wählt der PC „Empfangen“ und das Handy scannt den QR-Code. Dann ist der PC derjenige, dessen Seite geöffnet bleiben muss, bis alles heruntergeladen ist.'
        ],
        links: [{ label: 'Android-Dateien auf den PC', href: '/de/transfert-fichier-android-pc' }]
      }
    ],
    faq: [
      ['Brauche ich eine App auf dem Handy?', 'Nein. Ein aktueller Browser wie Safari oder Chrome reicht.'],
      ['Funktioniert das mit iPhone und Android?', 'Ja. Der Ablauf ist gleich; nur der Speicherort der Downloads unterscheidet sich.'],
      ['Kann ich mehrere Dateien gleichzeitig schicken?', 'Ja. Markiere mehrere Dateien oder füge über „+ Weitere Dateien hinzufügen“ welche hinzu.'],
      ['Kann ich einen Link vom PC aufs Handy schicken?', 'Ja. Statt einer Datei gibst du am PC einen Text ein, klickst auf „+ Text hinzufügen“ und sendest ihn. Auf dem Handy erscheint er mit einem „Kopieren“-Button.'],
      ['Ist das schneller als eine E-Mail an mich selbst?', 'Meist ja, weil nichts erst hoch- und wieder heruntergeladen wird und keine Anhangsgrenze gilt. Wie schnell es geht, hängt aber von deinem WLAN und der Dateigröße ab.'],
      ['Was passiert, wenn ich die Seite auf dem Handy schließe?', 'Dann ist die Sitzung beendet. Bereits heruntergeladene Dateien bleiben auf dem Handy, alles andere musst du erneut senden.']
    ]
  },

  '/transfert-fichier-android-iphone': {
    updatedAt,
    eyebrow: 'Android ↔ iPhone',
    title: 'Dateien zwischen Android und iPhone übertragen',
    heading: 'Dateien und Fotos zwischen Android und iPhone übertragen',
    description: 'Fotos und Dateien von Android aufs iPhone übertragen und umgekehrt: direkt im Browser per QR-Code, ohne Bluetooth, Kabel oder Konto.',
    lead: 'Android und iPhone verstehen sich beim Teilen nicht von selbst: AirDrop gibt es nur bei Apple, Quick Share nur in der Android- und Windows-Welt. Wenn du ein paar Fotos, Videos oder Dokumente von Android auf das iPhone (oder umgekehrt) übertragen willst, verbindet Sendlyy die beiden Browser über einen QR-Code im selben WLAN.',
    steps: [
      ['Empfangendes Handy vorbereiten', 'Öffne Sendlyy auf dem Handy, das die Dateien bekommen soll – zum Beispiel dem iPhone – und tippe auf „Empfangen“.'],
      ['Mit dem sendenden Handy scannen', 'Scanne den QR-Code mit der Kamera des anderen Handys und öffne den Link. Alternativ dort „Senden“ wählen und den 6-stelligen Code eingeben.'],
      ['Fotos oder Dateien senden', 'Tippe auf „Dateien auswählen“, wähle die Inhalte aus und tippe auf „Senden“. Beide Bildschirme bleiben dabei an.'],
      ['Auf dem Empfänger herunterladen', 'Speichere die Dateien mit „Herunterladen“ oder „Alle herunterladen“. Auf dem iPhone landen sie in der Dateien-App.']
    ],
    sections: [
      {
        title: 'Fotos von Android auf das iPhone holen',
        paragraphs: [
          'Auf dem iPhone speichert Safari heruntergeladene Bilder zunächst in der Dateien-App unter „Downloads“. Um ein Foto in der Fotos-App zu haben, öffnest du es dort und wählst „Teilen > Bild sichern“. Bei vielen Bildern kannst du in der Dateien-App mehrere markieren und gemeinsam teilen.',
          'Lädst du mit „Alle herunterladen“ eine ZIP-Datei herunter, entpackt die Dateien-App sie mit einem Tippen.'
        ]
      },
      {
        title: 'Vom iPhone zu Android: HEIC beachten',
        paragraphs: [
          'Sendet das iPhone Fotos, kann je nach Einstellung und Auswahl eine HEIC-Datei ankommen. Viele aktuelle Android-Geräte öffnen HEIC, ältere oder einzelne Apps jedoch nicht. Wenn das ein Problem ist, stelle auf dem iPhone unter „Kamera > Formate“ auf „Maximale Kompatibilität“ um, bevor du neue Fotos aufnimmst. Sendlyy selbst verändert das Format nicht.'
        ]
      },
      {
        title: 'Ein kompletter Umzug braucht ein anderes Werkzeug',
        paragraphs: [
          'Wechselst du komplett von Android auf ein neues iPhone, ist die App „Auf iOS übertragen“ von Apple der richtige Weg: Sie übernimmt bei der Einrichtung Kontakte, Nachrichten, Fotos und mehr. Sendlyy ist für gezielte Übertragungen gedacht, nicht für die Migration eines ganzen Handys, und es überträgt weder Apps noch Chats oder Einstellungen.',
          'Sinnvoll ist Sendlyy dagegen nach dem Umzug: wenn dir auffällt, dass ein PDF, ein Video oder ein paar Fotos auf dem alten Android-Handy fehlen, oder wenn du einem Freund mit iPhone schnell Bilder vom gemeinsamen Ausflug schicken willst, ohne dass sie in einem Messenger verkleinert werden.'
        ]
      },
      {
        title: 'Zwei Handys, ein Netzwerk',
        paragraphs: [
          'Beide Handys müssen sich im lokalen Netzwerk erreichen. Ist eines davon im Mobilfunknetz, klappt die direkte Verbindung oft nicht. Ohne gemeinsames WLAN aktiviert ein Handy seinen Hotspot und das andere verbindet sich damit; so bleibt die Übertragung lokal.'
        ],
        bullets: ['Beide Displays während der Übertragung anlassen', 'Mit einer einzelnen Datei testen, dann größere Auswahl senden', 'Freien Speicher auf dem Empfänger prüfen', 'VPN und iCloud Privat-Relay bei Problemen kurz ausschalten']
      },
      {
        title: 'Hilfe, wenn die Handys sich nicht verbinden',
        paragraphs: [
          'Scheitert die Verbindung, zeigt Sendlyy einen Hilfebildschirm mit den wichtigsten Lösungen und einem Button „Erneut versuchen“. Prüfe außerdem, ob die Sitzung nicht schon abgelaufen ist. Ausführliche Erklärungen findest du in der Anleitung zur Fehlerbehebung.'
        ],
        links: [{ label: 'Verbindungsprobleme beheben', href: '/de/depannage-connexion-webrtc' }, { label: 'Hilfe-Center', href: '/de/aide' }]
      }
    ],
    faq: [
      ['Brauche ich Bluetooth?', 'Nein. Sendlyy verbindet die Browser über das Netzwerk per WebRTC, Bluetooth spielt keine Rolle.'],
      ['Werden Fotos und Videos komprimiert?', 'Nein. Die ausgewählte Datei kommt im selben Format und in derselben Qualität an.'],
      ['Kann ich WhatsApp-Chats übertragen?', 'Nein. Sendlyy überträgt einzelne Dateien und Text, keine App-Daten oder Chatverläufe.'],
      ['Funktioniert das auch in beide Richtungen?', 'Ja. Das empfangende Handy wählt „Empfangen“, egal ob es ein iPhone oder ein Android-Gerät ist.'],
      ['Muss ich mich anmelden?', 'Nein. Es gibt kein Konto, die Sitzung läuft nach 15 Minuten ab.'],
      ['Kann ich Kontakte oder Kalender übertragen?', 'Nur wenn du sie vorher als Datei exportierst, etwa als vCard. Für einen vollständigen Wechsel ist „Auf iOS übertragen“ oder die Synchronisierung über dein Konto der bessere Weg.']
    ]
  },

  '/partage-texte-entre-appareils': {
    updatedAt,
    eyebrow: 'Text teilen',
    title: 'Text und Links zwischen Handy und PC teilen',
    heading: 'Text und Links zwischen Handy und PC teilen',
    description: 'Einen Link, eine Adresse oder eine Notiz vom Handy auf den PC schicken oder umgekehrt: Text einfügen, senden und mit einem Klick kopieren.',
    lead: 'Ein langer Link auf dem Handy, den du am PC öffnen willst, oder eine Adresse vom PC, die in die Karten-App des Handys soll: Abtippen ist mühsam, sich selbst E-Mails oder WhatsApp-Nachrichten zu schicken auch. Mit Sendlyy fügst du den Text auf dem sendenden Gerät ein, und er erscheint auf dem empfangenden Gerät mit einem „Kopieren“-Button.',
    steps: [
      ['Zielgerät empfängt', 'Öffne Sendlyy auf dem Gerät, auf dem der Text ankommen soll, und wähle „Empfangen“. Der Text geht immer vom sendenden zum empfangenden Gerät.'],
      ['Anderes Gerät verbinden', 'Scanne den QR-Code oder wähle auf dem anderen Gerät „Senden“ und gib den 6-stelligen Code ein.'],
      ['Text einfügen und senden', 'Tippe oder füge den Text in das Textfeld ein, tippe auf „+ Text hinzufügen“ und dann auf „Senden“.'],
      ['Auf dem Empfänger kopieren', 'Der Text erscheint unter „Geteilter Text“. Ein Klick auf „Kopieren“ legt ihn in die Zwischenablage.']
    ],
    sections: [
      {
        title: 'Typische Anwendungsfälle für Text',
        paragraphs: [
          'Die Textfunktion ist für kurze Inhalte gedacht, die du sofort auf dem anderen Gerät brauchst. Sie spart das Abtippen langer Adressen mit Sonderzeichen, bei denen ein einziger Tippfehler den Link unbrauchbar macht.'
        ],
        bullets: ['Einen Artikel-Link vom Handy am großen Bildschirm weiterlesen', 'Eine Adresse vom PC in die Karten-App des Handys übernehmen', 'Eine Sendungsnummer oder Bestellnummer übertragen', 'Notizen oder Textentwürfe zwischen Geräten verschieben']
      },
      {
        title: 'Richtung festlegen: wer empfängt, wer sendet',
        paragraphs: [
          'Soll ein Link vom Handy auf den PC, wählt der PC „Empfangen“ und das Handy sendet. Soll eine Adresse vom PC aufs Handy, ist es umgekehrt: Das Handy empfängt und zeigt den Code an, den du am PC unter „Senden“ eintippst.',
          'Das Textfeld findest du auf der Sendeseite, solange noch keine Dateien ausgewählt sind. Willst du Text und Dateien zusammen schicken, füge zuerst den Text hinzu und danach über „+ Weitere Dateien hinzufügen“ die Dateien.'
        ]
      },
      {
        title: 'Passwörter und vertrauliche Daten',
        paragraphs: [
          'Der Text wird wie Dateien verschlüsselt und direkt zwischen den Geräten übertragen, nicht auf einem Server gespeichert. Trotzdem steht er danach offen auf dem Bildschirm des Empfängers und kann in der Zwischenablage landen. Auf geteilten oder fremden Geräten solltest du deshalb keine Passwörter oder Zugangsdaten übertragen; für Zugangsdaten ist ein Passwortmanager meist die bessere Wahl.'
        ]
      },
      {
        title: 'Kein Verlauf, keine Synchronisierung',
        paragraphs: [
          'Sendlyy ist keine geteilte Zwischenablage, die im Hintergrund läuft. Es gibt keinen Verlauf: Schließt du die Seite oder läuft die Sitzung nach 15 Minuten ab, ist der Text dort weg. Kopiere ihn also, bevor du die Seite verlässt.',
          'Brauchst du ständig dieselbe Zwischenablage auf Handy und PC, sind Funktionen wie Microsofts Smartphone-Link oder die Zwischenablage-Synchronisierung deines Systems besser geeignet. Sendlyy ist für den einzelnen Moment gedacht, in dem du schnell etwas rüberschieben willst, ohne Konto und ohne etwas einzurichten.'
        ]
      },
      {
        title: 'Text kommt nicht an',
        paragraphs: [
          'Wird nichts angezeigt, sind die Geräte meist nicht verbunden. Prüfe, ob beide im selben WLAN sind und die Empfangsseite noch offen ist. Bei Gäste-WLAN hilft der Handy-Hotspot. Und vergiss nicht, nach „+ Text hinzufügen“ auch auf „Senden“ zu tippen.'
        ],
        links: [{ label: 'Verbindungsprobleme beheben', href: '/de/depannage-connexion-webrtc' }, { label: 'Dateien vom PC aufs Handy', href: '/de/transfert-fichier-pc-telephone' }]
      }
    ],
    faq: [
      ['Wird der Text gespeichert?', 'Nein. Er wird direkt zwischen den Geräten übertragen und nur auf der geöffneten Empfangsseite angezeigt.'],
      ['Gibt es eine Längenbegrenzung?', 'Die Funktion ist für Links, Notizen und kurze Texte gedacht. Für lange Dokumente sendest du besser die Datei selbst.'],
      ['Kann ich Text in beide Richtungen schicken?', 'Ja, aber pro Sitzung immer vom sendenden zum empfangenden Gerät. Für die Gegenrichtung tauschst du die Rollen in einer neuen Sitzung.'],
      ['Brauche ich ein Konto?', 'Nein. Seite öffnen, verbinden, Text senden – ohne Anmeldung.'],
      ['Bleiben Zeilenumbrüche und Sonderzeichen erhalten?', 'Ja. Der Text wird so übertragen, wie du ihn eingefügt hast, und lässt sich mit „Kopieren“ unverändert übernehmen.'],
      ['Warum ist das Textfeld verschwunden?', 'Sobald Dateien ausgewählt sind, blendet die Sendeseite das Textfeld aus. Entferne die Auswahl mit „Alles löschen“ oder füge den Text beim nächsten Mal zuerst hinzu.']
    ]
  },

  '/depannage-connexion-webrtc': {
    updatedAt,
    eyebrow: 'Fehlerbehebung',
    title: 'Verbindungsprobleme bei Sendlyy beheben',
    heading: 'Verbindungsprobleme beheben: wenn sich die Geräte nicht finden',
    description: 'Geräte finden sich nicht? Ursachen und Lösungen: abgelaufene Sitzung, verschiedene Netze, Gäste-WLAN, VPN, Privat-Relay und der Handy-Hotspot als Ausweg.',
    lead: 'Sendlyy verbindet zwei Geräte direkt im lokalen Netzwerk, ohne Server, der die Dateien weiterleitet. Das schützt deine Daten, bedeutet aber auch: Wenn das Netzwerk direkte Verbindungen blockiert, kommt keine Übertragung zustande. Die gute Nachricht: Fast immer steckt eine von wenigen Ursachen dahinter, und die meisten lassen sich in einer Minute beheben.',
    steps: [
      ['Neue Sitzung starten', 'Lade die Seite auf dem empfangenden Gerät neu, klicke auf „Empfangen“ und verwende nur den neuen QR-Code oder Code. Sitzungen laufen nach 15 Minuten ab.'],
      ['Netzwerk prüfen', 'Verbinde beide Geräte mit demselben WLAN. Ein Handy im Mobilfunknetz (4G/5G) erreicht den PC im WLAN in der Regel nicht direkt.'],
      ['VPN, Proxy und Privat-Relay ausschalten', 'Deaktiviere diese Dienste vorübergehend auf beiden Geräten und versuche es erneut.'],
      ['Notfalls den Handy-Hotspot nutzen', 'Isoliert das WLAN die Geräte, schalte den Hotspot des Handys ein und verbinde den Computer damit. Die Übertragung bleibt lokal.']
    ],
    sections: [
      {
        title: 'So erkennst du den Hilfebildschirm',
        paragraphs: [
          'Kommt nach einiger Zeit keine direkte Verbindung zustande, zeigt Sendlyy einen Bildschirm mit der Überschrift „Die beiden Geräte finden sich nicht“. Darunter stehen die wichtigsten Tipps: gleiches WLAN, Handy-Hotspot bei Gäste-, Hotel-, Schul- oder Firmen-WLAN, VPN/Proxy/Privat-Relay deaktivieren und die Seite geöffnet lassen.',
          'Mit „Erneut versuchen“ startest du einen neuen Verbindungsversuch, nachdem du etwas geändert hast. Der Link „Hilfe zur Fehlerbehebung“ führt zu dieser Seite.'
        ]
      },
      {
        title: 'Ursache 1: Sitzung abgelaufen oder falscher Code',
        paragraphs: [
          'Jede Sitzung gilt 15 Minuten. Danach meldet die Sendeseite „Sitzung abgelaufen“. Auch ein alter QR-Code aus einem früheren Versuch oder ein vertippter Code führen ins Leere. Starte am Empfänger mit „Empfangen“ neu und nutze nur den aktuellen Code.'
        ]
      },
      {
        title: 'Ursache 2: Unterschiedliche Netzwerke',
        paragraphs: [
          'Sendlyy nutzt keinen TURN-Relay-Server. Die Geräte müssen sich deshalb im lokalen Netzwerk direkt erreichen. Typische Stolperfallen:'
        ],
        bullets: ['Das Handy hat das WLAN verlassen und ist auf Mobilfunk gewechselt', 'PC per Kabel im Firmennetz, Handy im Gäste-WLAN', 'Das Handy hat sich automatisch mit einem anderen bekannten WLAN verbunden', 'WLAN-Repeater oder Mesh mit eigenem Gastnetz']
      },
      {
        title: 'Ursache 3: Gäste-WLAN mit Client-Isolation',
        paragraphs: [
          'Gäste-, Hotel-, Schul-, Uni- und Firmennetze isolieren Geräte häufig voneinander, damit sich fremde Geräte nicht sehen. Für Sendlyy wirkt das wie zwei getrennte Netze, obwohl beide Geräte „im selben WLAN“ sind. Das kannst du am Gerät nicht abschalten; hier hilft der Hotspot.',
          'Typisches Anzeichen: Beide Geräte haben Internet, der QR-Code lässt sich öffnen, aber die Verbindung kommt nie zustande und nach einer Weile erscheint der Hilfebildschirm. Zu Hause kann auch ein aktiviertes Gastnetz des eigenen Routers die Ursache sein; verbinde dann beide Geräte mit dem Hauptnetz.'
        ]
      },
      {
        title: 'Der Hotspot-Trick Schritt für Schritt',
        paragraphs: [
          'Mit dem Hotspot baut das Handy ein eigenes kleines Netzwerk auf. Die Übertragung läuft dann direkt zwischen Handy und Computer und verbraucht für die Dateien selbst kein mobiles Datenvolumen; nur der Verbindungsaufbau braucht kurz Internet.'
        ],
        bullets: ['iPhone: Einstellungen > Persönlicher Hotspot > „Zugriff für andere erlauben“ einschalten', 'Android: Einstellungen > Netzwerk/Verbindungen > Hotspot und Tethering > Mobiler Hotspot aktivieren', 'Am Computer das WLAN des Handys auswählen und das angezeigte Passwort eingeben', 'Sendlyy auf beiden Geräten neu laden und eine neue Sitzung starten']
      },
      {
        title: 'Ursache 4 bis 6: VPN, Hintergrund und Browser',
        paragraphs: [
          'Ein VPN, ein Proxy oder iCloud Privat-Relay leitet den Verkehr um und kann die direkte Verbindung verhindern. Schalte sie für die Dauer der Übertragung aus.',
          'Auf Handys pausiert das System Browser-Tabs, sobald du die App wechselst oder das Display sperrt. Lass beide Seiten im Vordergrund und die Bildschirme an. Ein veralteter Browser kann WebRTC fehlerhaft unterstützen: Aktualisiere Safari (über iOS), Chrome, Edge oder Firefox und vermeide eingebettete Browser anderer Apps.'
        ],
        links: [{ label: 'Zum Hilfe-Center', href: '/de/aide' }, { label: 'Sendlyy starten', href: '/de' }]
      }
    ],
    faq: [
      ['Warum nutzt Sendlyy keinen Relay-Server?', 'Damit deine Dateien nie über einen fremden Server laufen. Der Preis dafür ist, dass manche restriktiven Netzwerke keine Übertragung erlauben.'],
      ['Verbraucht der Hotspot mein Datenvolumen?', 'Die Dateien laufen direkt zwischen den Geräten. Allerdings können andere Programme auf dem Computer den Hotspot nebenbei für Internetverkehr nutzen.'],
      ['Warum bricht die Übertragung ab, wenn das Handy gesperrt wird?', 'iOS und Android pausieren Browser im Hintergrund. Lass das Display an, bis alles übertragen ist.'],
      ['Die Verbindung steht, aber nichts kommt an?', 'Prüfe, ob du auf „Senden“ getippt hast und beide Seiten noch offen sind. Teste mit einer einzelnen kleinen Datei.'],
      ['Klappt es zwischen zwei Orten über das Internet?', 'Nein, darauf ist Sendlyy nicht ausgelegt. Beide Geräte müssen sich im selben lokalen Netzwerk erreichen.'],
      ['Was bedeutet „Beim App-Wechsel pausiert“?', 'Du hast die Sendeseite kurz verlassen. Sendlyy setzt automatisch fort, wenn du zurückkehrst. Bei großen Dateien bleibst du besser durchgehend auf der Seite.']
    ]
  },

  '/comparatif-localsend-pairdrop-snapdrop': {
    updatedAt,
    eyebrow: 'Vergleich',
    title: 'Sendlyy, LocalSend, PairDrop und Snapdrop im Vergleich',
    heading: 'Sendlyy, LocalSend, PairDrop oder Snapdrop: welches Tool passt zu dir?',
    description: 'Vier kostenlose Tools für Dateiübertragung ohne Kabel im ehrlichen Vergleich: Installation, Geräteerkennung, Offline-Nutzung und blockierte Netzwerke.',
    lead: 'Sendlyy, LocalSend, PairDrop und Snapdrop schicken Dateien von einem Gerät zum anderen, ohne Kabel und ohne Konto. Trotzdem funktionieren sie unterschiedlich, und welches Tool am besten passt, hängt von deiner Situation ab: Darfst du eine App installieren, hast du Internet, und lässt dein Netzwerk direkte Verbindungen zu? Ob du eine Alternative zu Snapdrop suchst oder LocalSend und PairDrop gegeneinander abwägst: Dieser Vergleich gibt ehrliche Antworten, auch dort, wo ein anderes Tool besser abschneidet als Sendlyy.',
    steps: [
      ['Klären, ob du eine App installieren kannst', 'Auf einem Firmenrechner, einem gemeinsam genutzten PC oder dem Handy eines Bekannten ist eine Installation oft nicht möglich oder nicht erwünscht. Dann fällt LocalSend weg, und du bleibst bei einem Tool, das im Browser läuft.'],
      ['Prüfen, ob Internet verfügbar ist', 'Ganz ohne Internetverbindung funktioniert nur LocalSend, weil es die Geräte direkt im lokalen Netzwerk findet. Sendlyy, PairDrop und Snapdrop brauchen Internet, um die Seite zu laden und die Geräte miteinander zu verbinden.'],
      ['Das Netzwerk berücksichtigen', 'Gäste-, Hotel- und Firmen-WLANs blockieren häufig direkte Verbindungen. Sendlyy schickt deine Dateien dann bewusst nicht über einen Server, sondern schlägt den Hotspot deines Handys vor; PairDrop kann je nach Instanz auf ein Relay ausweichen.'],
      ['Mit einer kleinen Datei testen', 'Egal welches Tool du nimmst: Schicke zuerst ein einzelnes Foto, um zu prüfen, ob sich die Geräte sehen. Starte danach die große Übertragung und lass beide Bildschirme an.']
    ],
    sections: [
      {
        title: 'Die Vergleichstabelle im Überblick',
        paragraphs: ['Die Tabelle fasst die Unterschiede zusammen, die beim Verschicken einer Datei wirklich zählen. Alle vier Tools sind kostenlos, und keines verlangt ein Konto. Die Funktionen der anderen Projekte können sich ändern: Wirf vor deiner Entscheidung einen Blick auf ihre offiziellen Websites.'],
        table: {
          caption: 'Sendlyy, LocalSend, PairDrop und Snapdrop im Vergleich',
          head: ['Kriterium', 'Sendlyy', 'LocalSend', 'PairDrop', 'Snapdrop'],
          rows: [
            ['Installation', 'Keine, läuft im Browser', 'App auf jedem Gerät', 'Keine, läuft im Browser (installierbar)', 'Keine, läuft im Browser'],
            ['Anderes Gerät finden', 'QR-Code oder 6-stelliger Code', 'Automatische Erkennung im lokalen Netzwerk', 'Automatische Erkennung, gekoppelte Geräte oder Raum-Code', 'Automatische Erkennung im selben Netzwerk'],
            ['Ohne Internetverbindung', 'Nein', 'Ja, nur im lokalen Netzwerk', 'Nein', 'Nein'],
            ['Netzwerk blockiert direkte Verbindungen', 'Kein Relay: Die Datei läuft nie über einen Server', 'Die Geräte müssen sich im lokalen Netzwerk sehen', 'Relay je nach Instanz möglich', 'Je nach Instanz'],
            ['Text teilen', 'Ja', 'Ja', 'Ja', 'Ja'],
            ['Konto', 'Keins', 'Keins', 'Keins', 'Keins'],
            ['Quellcode', 'Nicht veröffentlicht', 'Open Source', 'Open Source', 'Open Source']
          ]
        }
      },
      {
        title: 'Wann Sendlyy die richtige Wahl ist',
        paragraphs: ['Sendlyy eignet sich für den spontanen Austausch zwischen zwei Geräten, die sich nicht kennen: vom iPhone auf einen Windows-PC, vom Handy eines Freundes auf deins oder vom Desktop-Rechner aufs Smartphone. Du öffnest die Website, scannst den QR-Code oder tippst den sechsstelligen Code ein. Es gibt nichts zu installieren und nichts einzurichten.', 'Die Dateien gehen direkt von einem Browser zum anderen. Sendlyy speichert sie nicht und leitet sie nicht weiter: Verhindert das Netzwerk die direkte Verbindung, bricht die Übertragung mit einer Erklärung ab, statt still über einen Server zu laufen.']
      },
      {
        title: 'Wann LocalSend besser passt',
        paragraphs: ['LocalSend ist eine Open-Source-App für Windows, macOS, Linux, Android und iOS. Ist sie einmal auf deinen Geräten installiert, findet sie diese automatisch und funktioniert sogar ohne Internet, etwa im Netzwerk eines Routers ohne Internetzugang oder über einen Handy-Hotspot. Für tägliche Übertragungen zwischen deinen eigenen Geräten ist das eine ausgezeichnete Wahl.']
      },
      {
        title: 'Wann PairDrop oder Snapdrop sinnvoll sind',
        paragraphs: ['Snapdrop hat die Dateiübertragung im Browser bekannt gemacht: Geräte, die im selben Netzwerk die Seite öffnen, erscheinen automatisch. PairDrop, ein Open-Source-Projekt auf Basis von Snapdrop, ergänzt dauerhaft gekoppelte Geräte, Räume, denen man mit einem Code beitritt, und ein Relay, wenn die direkte Verbindung scheitert. Wenn es für dich in Ordnung ist, dass ein Relay-Server deine verschlüsselten Dateien in einem schwierigen Netzwerk transportiert, kann PairDrop dort funktionieren, wo Sendlyy aufhört.']
      },
      {
        title: 'Was Sendlyy nicht kann',
        paragraphs: ['Sendlyy erkennt Geräte in der Nähe nicht von selbst: Du brauchst immer einen QR-Code oder einen Code. Es funktioniert nicht offline und umgeht kein Netzwerk, das Peer-to-Peer-Verbindungen blockiert. Das ist eine bewusste Entscheidung, damit keine Datei je über einen Server läuft. In diesem Fall löst der Hotspot deines Handys das Problem fast immer.'],
        links: [{ label: 'Zur Hilfe bei Verbindungsproblemen', href: '/de/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Welches Tool ist am schnellsten?', 'Im selben WLAN nutzen alle vier eine direkte Verbindung, die Geschwindigkeit hängt also vor allem vom Netzwerk ab. Ein Relay ist, wenn es zum Einsatz kommt, in der Regel langsamer als eine direkte Verbindung.'],
      ['Welches Tool schützt meine Dateien am besten?', 'Alle vier verschlüsseln die Übertragung. Der Unterschied liegt im Weg der Daten: Bei Sendlyy und LocalSend läuft eine Datei nie über einen Relay-Server.'],
      ['Kann ich Dateien vom iPhone auf einen Windows-PC schicken?', 'Ja, mit allen vier Tools. Ohne Installation funktionieren Sendlyy, PairDrop und Snapdrop in Safari und im Browser des PCs.'],
      ['Warum nutzt Sendlyy kein Relay?', 'Ein Relay kostet Geld und schickt deine Dateien über einen Server. Sendlyy bleibt kostenlos und strikt direkt, auch wenn das heißt, dass du bei einem Fehlschlag eine andere Netzwerklösung brauchst.']
    ]
  },

  '/transfert-video-iphone-pc': {
    updatedAt: '2026-12-25',
    eyebrow: 'IPHONE-VIDEOS → PC',
    title: 'Videos vom iPhone auf den PC übertragen – ohne Kabel',
    heading: 'Videos vom iPhone auf den Windows-PC übertragen: ohne Kabel und iTunes',
    description: 'Lange Videos und 4K-Clips vom iPhone auf den Windows-PC übertragen: im Browser, ohne Kabel, ohne iTunes, ohne Cloud-Upload und in Originalqualität.',
    lead: 'Videos sind das, was sich am schwersten vom iPhone herunterholen lässt. Für E-Mails sind sie zu groß, Messenger komprimieren sie, der iCloud-Speicher ist voll, und der Import per Kabel in die Windows-Fotos-App bricht bei langen Clips gern mittendrin ab. Sendlyy geht einen anderen Weg: Du öffnest eine Seite am PC, scannst einen QR-Code mit dem iPhone, und die Videos wandern direkt vom Handy auf den Rechner – in Originalqualität.',
    steps: [
      ['sendlyy.net am PC öffnen', 'Rufe in Chrome oder Edge auf deinem Windows-PC sendlyy.net auf. Auf der Seite erscheinen ein QR-Code und ein 6-stelliger Code. Lass den Tab geöffnet und sichtbar.'],
      ['QR-Code mit dem iPhone scannen', 'Halte die iPhone-Kamera auf den QR-Code und tippe auf den angezeigten Link; er öffnet sich in Safari. Klappt das Scannen nicht, öffne sendlyy.net auf dem iPhone und gib den 6-stelligen Code ein.'],
      ['Videos auswählen und senden', 'Tippe auf die Dateiauswahl, öffne deine Mediathek und markiere ein oder mehrere Videos. Tippe auf „Senden“ und lass Safari im Vordergrund und den Bildschirm an, bis der Fortschrittsbalken durchgelaufen ist.'],
      ['Videos am PC herunterladen', 'Jedes Video erscheint auf der PC-Seite, sobald es angekommen ist. Mit „Herunterladen“ speicherst du es, standardmäßig im Windows-Ordner „Downloads“.']
    ],
    sections: [
      {
        title: 'Warum iPhone-Videos schwieriger zu übertragen sind als Fotos',
        paragraphs: ['Ein Foto ist ein paar Megabyte groß. Ein Video spielt in einer anderen Liga: Laut Apple belegt eine Minute in 4K mit 60 Bildern pro Sekunde rund 400 MB, mit 30 Bildern pro Sekunde etwa 170 MB. Zehn Minuten Schulaufführung oder Hochzeitsrede sind schnell mehrere Gigabyte.', 'An dieser Größe scheitern die üblichen Wege. Das E-Mail-Postfach lehnt den Anhang ab, WhatsApp und andere Messenger rechnen den Clip klein, der kostenlose iCloud-Speicher ist voll, und der Kabelimport kann an einer einzigen großen Datei hängen bleiben. Wer das Video direkt von Gerät zu Gerät schickt, spart sich den Umweg über einen Server und die Wartezeit beim Hochladen.']
      },
      {
        title: 'Originalqualität: Die .MOV-Datei kommt so an, wie sie gefilmt wurde',
        paragraphs: ['Sendlyy wandelt nichts um und komprimiert nichts neu. Der PC erhält die Datei, die das iPhone übergibt – in der Regel eine .MOV-Datei in HEVC (H.265) mit unveränderter Auflösung, Bildrate und Tonspur. Bei langen Videos zeigt iOS vor dem Start manchmal kurz „Vorbereiten“ an: Das iPhone stellt die Datei bereit, Sendlyy verändert sie nicht.', 'Der Haken liegt bei Windows: HEVC lässt sich nicht immer von Haus aus abspielen. Wenn das Video mit Ton, aber schwarzem Bild startet oder sich gar nicht öffnet, installiere die HEVC-Videoerweiterungen aus dem Microsoft Store oder spiele die Datei einfach mit dem kostenlosen VLC ab, der .MOV und HEVC direkt beherrscht.']
      },
      {
        title: '4K-Videos mit mehreren Gigabyte senden',
        paragraphs: ['Sendlyy legt keine feste Obergrenze für die Dateigröße fest, aber sehr große Videos hängen vom Browser und vom freien Speicher des empfangenden Geräts ab. Auf einem PC mit aktuellem Chrome oder Edge werden große Dateien schon beim Eintreffen auf die Festplatte geschrieben statt im Arbeitsspeicher gehalten – mehrere GB sind damit möglich. Andere Browser stoßen bei sehr großen Dateien früher an Grenzen.', 'Eine Übertragung läuft nicht im Hintergrund weiter und lässt sich nach dem Schließen der Seite nicht fortsetzen. Bereite deshalb beide Geräte vor, bevor du etwas Langes sendest.'],
        bullets: ['Prüfe, ob auf dem PC mehr Speicher frei ist, als die Videos insgesamt groß sind', 'Stelle die automatische Sperre am iPhone für die Dauer auf „Nie“ und schließe das Ladegerät an', 'Lass Safari im Vordergrund: nicht die App wechseln, das Handy nicht sperren', 'Bleib in der Nähe des Routers; das 5-GHz-WLAN ist spürbar schneller', 'Sende sehr lange Videos einzeln statt zwanzig auf einmal']
      },
      {
        title: 'Wenn iPhone und PC keine Verbindung aufbauen',
        paragraphs: ['Sendlyy funktioniert am besten, wenn beide Geräte im selben WLAN sind. In manchen Netzen kann die direkte Verbindung scheitern: Gast- oder Hotel-WLAN, das Geräte voneinander abschottet, ein aktives VPN auf einem der beiden Geräte oder ein iPhone, das unbemerkt auf mobile Daten gewechselt hat. Schalte das VPN aus, prüfe, ob beide Geräte denselben WLAN-Namen anzeigen, lade die Seite am PC neu, um einen frischen Code zu erhalten, und versuche es noch einmal.'],
        links: [{ label: 'Verbindung startet nicht? So behebst du es', href: '/de/depannage-connexion-webrtc' }]
      },
      {
        title: 'Welchen Weg deine Videos nehmen – und welchen nicht',
        paragraphs: ['Die Videos gehen über eine direkte WebRTC-Verbindung vom iPhone zum PC und sind unterwegs durch WebRTC verschlüsselt. Der Sendlyy-Server hilft den beiden Browsern nur, einander zu finden; die Videos werden dort nicht gespeichert. Du brauchst kein Konto, musst nichts installieren, und der Dienst ist kostenlos.', 'Sobald beide Geräte verbunden sind, kann jedes an das andere senden. In derselben Sitzung kannst du also auch eine Datei vom PC zurück aufs iPhone schicken.']
      },
      {
        title: 'Doch eher Fotos oder Dokumente als Videos?',
        paragraphs: ['Das Vorgehen ist dasselbe, die Fragen sind andere: HEIC bei Bildern, die Dateien-App und iCloud Drive bei Dokumenten. Für beides gibt es eine eigene Anleitung.'],
        links: [{ label: 'iPhone-Fotos auf den PC übertragen', href: '/de/transfert-photo-iphone-pc' }, { label: 'iPhone-Dateien auf den PC übertragen', href: '/de/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['Verliert das Video bei der Übertragung an Qualität?', 'Nein. Sendlyy komprimiert und konvertiert es nicht. Ein 4K-Video in HEVC bleibt auf dem PC eine 4K-.MOV-Datei in HEVC.'],
      ['Wie groß darf ein Video sein?', 'Eine feste Obergrenze gibt es nicht. Es kommt auf den Browser und den freien Speicherplatz am PC an. Mit aktuellem Chrome oder Edge sind mehrere GB möglich; bei noch mehr sendest du die Videos besser einzeln.'],
      ['Kann ich das iPhone währenddessen sperren oder die App wechseln?', 'Nein. iOS pausiert Safari im Hintergrund, und die Übertragung bricht ab. Lass die Seite im Vordergrund und den Bildschirm an, bis alles fertig ist.'],
      ['Warum zeigt mein Video unter Windows kein Bild?', 'Die Datei ist in Ordnung, Windows fehlt aber der HEVC-Codec. Installiere die HEVC-Videoerweiterungen aus dem Microsoft Store oder öffne das Video mit VLC.'],
      ['Werden die Videos vom iPhone gelöscht?', 'Nein. Der PC erhält eine Kopie. Die Originale bleiben in deiner Mediathek, bis du sie selbst löschst.'],
      ['Funktioniert es, wenn meine Videos in iCloud liegen?', 'Ja. Ist „iPhone-Speicher optimieren“ aktiv, muss das iPhone das Original aber erst aus iCloud laden – das kann einen Moment dauern, bevor das Senden beginnt.']
    ]
  }
};
