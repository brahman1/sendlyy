// Italian guide content — hand-written per guide (not machine-generic).
const updatedAt = '2026-12-04';

module.exports = {
  '/transfert-fichier-iphone-vers-pc': {
    updatedAt,
    eyebrow: 'iPhone → PC',
    title: 'Trasferire file da iPhone a PC senza cavo',
    heading: 'Come trasferire file da iPhone a PC senza cavo né iTunes',
    description: 'Invia PDF, documenti, archivi e video dall’iPhone a un PC Windows con Sendlyy: tutto nel browser, senza cavo USB, senza iTunes e senza account.',
    lead: 'Hai un PDF scaricato sull’iPhone, una scansione nell’app File o un video da passare al computer? Con Sendlyy apri una pagina nel browser del PC, la colleghi a Safari sull’iPhone e invii i file direttamente da un dispositivo all’altro sulla rete locale. Non servono iTunes, cavi, Bluetooth né un account.',
    steps: [
      ['Sul PC: scegli «Ricevi»', 'Apri sendlyy.net nel browser del PC e tocca «Ricevi». La pagina crea una sessione temporanea e mostra un codice QR e un codice di 6 cifre. Lasciala aperta.'],
      ['Sull’iPhone: collegati al PC', 'Inquadra il codice QR con la Fotocamera e apri il link in Safari. In alternativa apri Sendlyy sull’iPhone, scegli «Invia» e digita il codice di 6 cifre mostrato sul PC.'],
      ['Scegli i file da inviare', 'Tocca «Scegli file». iOS ti propone la Libreria foto, la fotocamera o «Sfoglia» per l’app File: lì trovi PDF, documenti e archivi. Puoi selezionarne più di uno e poi inviarli.'],
      ['Sul PC: scarica i file', 'Ogni file ricevuto compare con il pulsante «Scarica». Se ne sono arrivati diversi, «Scarica tutto» li raccoglie in un unico archivio ZIP. Chiudi la pagina solo dopo aver salvato tutto.']
    ],
    sections: [
      {
        title: 'Dall’app File al PC: cosa puoi inviare',
        paragraphs: ['Sendlyy trasmette il file così com’è: un PDF resta un PDF, un documento Pages resta un file Pages e un archivio ZIP non viene aperto né modificato. Non c’è conversione né compressione da parte di Sendlyy.'],
        bullets: ['PDF, scansioni e moduli compilati', 'Documenti Word, Excel, Pages o Numbers salvati in File', 'Archivi ZIP e allegati scaricati da Safari o dalla posta', 'Video e registrazioni vocali esportati in File']
      },
      {
        title: 'Libreria foto o «Sfoglia»: quale opzione toccare',
        paragraphs: ['Il selettore di iOS separa i contenuti: la Libreria foto mostra immagini e video del rullino, mentre «Sfoglia» apre l’app File, compresi iCloud Drive e la cartella «Sul mio iPhone». Un documento che non vedi tra le foto si trova quasi sempre in «Sfoglia».', 'Se un file è archiviato solo in iCloud Drive, l’iPhone deve prima scaricarlo: attendi che l’icona della nuvola scompaia prima di inviarlo. Per trasferire soprattutto foto, segui la guida dedicata.'],
        links: [{ label: 'Trasferire foto da iPhone a PC', href: '/it/transfert-photo-iphone-pc' }]
      },
      {
        title: 'Dove finiscono i file sul PC Windows',
        paragraphs: ['Il pulsante «Scarica» passa il file al browser, che lo salva nella cartella Download di Windows o nella cartella che hai scelto nelle impostazioni del browser. Se il browser chiede il permesso per scaricare più file, accetta il messaggio oppure usa «Scarica tutto» per ottenere un solo ZIP.', 'Fino a quando non scarichi un file, esiste solo nella pagina aperta: chiudendola prima, il file non viene conservato da nessuna parte.']
      },
      {
        title: 'Se l’iPhone non riesce a collegarsi',
        paragraphs: ['iPhone e PC devono essere sulla stessa rete Wi-Fi, e l’iPhone non deve usare i dati 4G/5G al posto del Wi-Fi. Le reti per ospiti, d’albergo o aziendali spesso isolano i dispositivi: in quel caso attiva l’hotspot personale dell’iPhone e collega il PC a quella rete.', 'Disattiva per un momento VPN e Relay privato e, se la sessione è scaduta, premi di nuovo «Ricevi» sul PC per ottenere un nuovo codice. Se la connessione diretta non riesce, Sendlyy mostra una schermata con questi consigli e un pulsante «Riprova».'],
        links: [{ label: 'Risolvere i problemi di connessione', href: '/it/depannage-connexion-webrtc' }]
      },
      {
        title: 'Cosa Sendlyy non sostituisce',
        paragraphs: ['Sendlyy serve per trasferimenti puntuali tra due dispositivi accesi nello stesso momento. Non è un backup dell’iPhone, non sincronizza cartelle e non conserva una cronologia: per il salvataggio completo del telefono restano più adatti iCloud o il backup sul computer.']
      }
    ],
    faq: [
      ['Devo installare iTunes o un’app?', 'No. Bastano Safari sull’iPhone e un browser recente sul PC. Non servono app, account né cavo USB.'],
      ['I file passano dal server di Sendlyy?', 'No. Il server mette in contatto i due dispositivi, ma i file viaggiano direttamente tra iPhone e PC su un canale WebRTC cifrato e non vengono memorizzati.'],
      ['Posso inviare più documenti in una volta?', 'Sì. Seleziona più file nel selettore di iOS; sul PC potrai scaricarli uno per uno o tutti insieme con «Scarica tutto».'],
      ['Perché devo tenere Safari aperto?', 'Se passi a un’altra app o blocchi lo schermo, iOS può sospendere la pagina e interrompere il trasferimento. Tieni Safari in primo piano fino alla fine.'],
      ['Quanto dura la sessione?', 'Una sessione scade dopo 15 minuti. Se il codice non funziona più, premi di nuovo «Ricevi» sul PC per crearne una nuova.']
    ]
  },

  '/transfert-photo-iphone-pc': {
    updatedAt,
    eyebrow: 'Foto iPhone → PC',
    title: 'Trasferire foto da iPhone a PC senza iTunes né cavo',
    heading: 'Come trasferire le foto dall’iPhone al PC senza iTunes',
    description: 'Passa foto e video dall’iPhone a un PC Windows con Sendlyy: stesso Wi-Fi, codice QR o codice di 6 cifre, anteprime e download sul PC, senza iTunes.',
    lead: 'Vuoi qualche foto sul computer senza mandartela via e-mail o collegare un cavo? Apri Sendlyy sui due dispositivi connessi allo stesso Wi-Fi: il PC riceve, l’iPhone invia. Scegli solo le immagini che ti servono, senza sincronizzare tutta la libreria e senza passare da un cloud.',
    steps: [
      ['Sul PC: tocca «Ricevi»', 'Apri Sendlyy nel browser del PC e scegli «Ricevi». Compaiono un codice QR e un codice temporaneo di 6 cifre: tieni la pagina aperta.'],
      ['Sull’iPhone: inquadra il codice QR', 'Usa la Fotocamera per leggere il codice QR e apri il link in Safari. Oppure apri Sendlyy, scegli «Invia» e digita il codice di 6 cifre.'],
      ['Seleziona le foto e invia', 'Tocca «Scegli file», poi Libreria foto, e seleziona le immagini o i video. Avvia l’invio e lascia Safari in primo piano finché non vedi la conferma.'],
      ['Sul PC: controlla e scarica', 'Le foto compaiono con un’anteprima quando il browser sa visualizzarle. Scaricale una alla volta o tutte insieme con «Scarica tutto».']
    ],
    sections: [
      {
        title: 'Prima del primo invio',
        paragraphs: ['Per la prima prova manda una sola foto: se arriva, la connessione funziona e puoi passare a una selezione più ampia.'],
        bullets: ['iPhone e PC collegati alla stessa rete Wi-Fi', 'Wi-Fi attivo sull’iPhone, non solo i dati mobili', 'Schermo dell’iPhone acceso durante l’invio', 'Codice della sessione aperta adesso, non di un trasferimento precedente']
      },
      {
        title: 'HEIC o JPEG: cosa arriva sul PC',
        paragraphs: ['Sendlyy non comprime le immagini: trasmette il file fornito dal selettore dell’iPhone. Spesso è un HEIC, il formato predefinito della fotocamera, ma in base alle impostazioni e al modo di selezione iOS può fornire anche un JPEG. Non considerare quindi il trasferimento come una copia garantita dell’originale della libreria.', 'Se il browser non mostra l’anteprima di un HEIC, il file è comunque arrivato. Per aprirlo su Windows può servire un visualizzatore compatibile; in alternativa, sull’iPhone puoi impostare Fotocamera > Formati su «Più compatibile» per le foto future.']
      },
      {
        title: 'Inviare molte foto e video in una volta',
        paragraphs: ['Puoi selezionare più elementi nella stessa sessione. Con lotti grandi o video lunghi il tempo dipende soprattutto dalle dimensioni dei file e dalla qualità del Wi-Fi.'],
        bullets: ['Avvicinati al router se il segnale è debole', 'Evita grossi download in parallelo sulla stessa rete', 'Controlla lo spazio libero sul disco del PC', 'Se un lotto si interrompe, rimanda solo le foto mancanti']
      },
      {
        title: 'Salvare le foto con «Scarica tutto»',
        paragraphs: ['Vedere le foto nella pagina non significa averle salvate sul computer. Quando arrivano più file, «Scarica tutto» crea un archivio ZIP da estrarre con un doppio clic in Esplora file. Il browser lo salva nella cartella Download, salvo diversa impostazione. Prima di chiudere la pagina, verifica che le foto siano davvero sul PC.']
      },
      {
        title: 'Il trasferimento delle foto non parte?',
        paragraphs: ['Controlla che il PC sia ancora sulla pagina di ricezione e che i due dispositivi siano sulla stessa rete. Un Wi-Fi per ospiti o aziendale può impedire ai dispositivi di vedersi: l’hotspot personale dell’iPhone, con il PC collegato, è la soluzione più semplice. Sendlyy non usa relay TURN, quindi anche una VPN può bloccare la connessione diretta.'],
        links: [{ label: 'Guida ai problemi di connessione', href: '/it/depannage-connexion-webrtc' }]
      },
      {
        title: 'Non è un backup della libreria Foto',
        paragraphs: ['Sendlyy è pensato per scegliere e passare alcune foto, non per archiviare migliaia di scatti o tenere sincronizzata la libreria. Per un backup completo usa una soluzione dedicata. Devi inviare documenti invece di foto? C’è una guida apposita.'],
        links: [{ label: 'Trasferire file da iPhone a PC', href: '/it/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['La qualità delle foto viene ridotta?', 'Sendlyy non applica alcuna compressione: il PC riceve esattamente il file fornito dal selettore dell’iPhone.'],
      ['Posso collegarmi senza scansionare il QR?', 'Sì. Sull’iPhone scegli «Invia» e inserisci il codice di 6 cifre mostrato sul PC che riceve.'],
      ['Le mie foto vengono caricate su un cloud?', 'No. Viaggiano direttamente dall’iPhone al PC tramite WebRTC; il server serve solo a stabilire la connessione e non le memorizza.'],
      ['Posso inviare le foto a un PC su un’altra rete?', 'Non è garantito. Senza relay TURN i due dispositivi devono potersi raggiungere sulla rete locale, quindi usa lo stesso Wi-Fi o l’hotspot dell’iPhone.'],
      ['Funziona anche con i video?', 'Sì. I video selezionati dalla libreria vengono inviati nel loro formato; per file molto grandi tieni lo schermo acceso fino alla fine.']
    ]
  },

  '/transfert-fichier-android-pc': {
    updatedAt,
    eyebrow: 'Android → PC',
    title: 'Trasferire file da Android a PC senza cavo',
    heading: 'Come trasferire file da Android a PC senza cavo USB',
    description: 'Invia foto, video e documenti da un telefono Android al PC dal browser con Sendlyy: niente cavo, niente Bluetooth, niente app da installare né account.',
    lead: 'Il cavo non si trova, il PC non riconosce il telefono o non vuoi installare nulla? Con Sendlyy il telefono Android sceglie i file, il PC li riceve nel browser e il trasferimento avviene direttamente tra i due dispositivi sulla rete locale. Funziona con Chrome e gli altri browser Android recenti, su qualsiasi marca.',
    steps: [
      ['Sul PC: apri Sendlyy e scegli «Ricevi»', 'Il PC crea una sessione temporanea con un codice QR e un codice di 6 cifre. Lascia la pagina aperta.'],
      ['Su Android: leggi il codice QR', 'Usa l’app Fotocamera o Google Lens per inquadrare il QR e apri il link nel browser. In alternativa scegli «Invia» su Sendlyy e digita il codice.'],
      ['Scegli i file e invia', 'Tocca «Scegli file»: Android apre il suo selettore, da cui puoi prendere foto, video, download e documenti. Seleziona più elementi se serve e avvia l’invio.'],
      ['Sul PC: scarica', 'Usa «Scarica» per ogni file o «Scarica tutto» per un unico ZIP, poi controlla la cartella Download.']
    ],
    sections: [
      {
        title: 'Quale browser usare su Android',
        paragraphs: ['Chrome, Samsung Internet, Firefox ed Edge per Android supportano WebRTC, la tecnologia usata da Sendlyy. Più che la marca del telefono conta che il browser sia aggiornato: se qualcosa non funziona, aggiornalo dal Play Store e riprova.', 'Se il QR si apre in un browser interno, per esempio dentro un’app di messaggistica, copia il link e aprilo nel browser principale.']
      },
      {
        title: 'Trovare i file giusti nel selettore Android',
        paragraphs: ['Il selettore dipende dalla versione di Android e dal produttore. In genere mostra prima le foto recenti; per PDF, archivi o registrazioni apri il menu laterale e scegli Download, Documenti o la memoria interna.'],
        bullets: ['Foto e screenshot dalla Galleria o da Google Foto', 'Video registrati con la fotocamera', 'PDF e allegati nella cartella Download', 'Note vocali e file audio', 'Archivi ZIP e APK scaricati']
      },
      {
        title: 'Cavo USB, Collegamento al telefono o browser?',
        paragraphs: ['Il cavo USB resta valido per copiare intere cartelle, ma richiede il cavo giusto e la modalità di trasferimento file. Collegamento al telefono di Windows è comodo se lo hai già configurato con il tuo account. Sendlyy è utile per un invio rapido senza configurazione: apri una pagina, inquadri un codice e scegli i file.']
      },
      {
        title: 'Quando il PC non vede il telefono Android',
        paragraphs: ['Su Android capita spesso che il telefono passi ai dati mobili se il Wi-Fi è debole o «senza internet»: verifica che sia davvero sulla stessa rete del PC. Su reti ospiti o aziendali, attiva l’hotspot del telefono e collega il PC a quella rete.', 'Disattiva VPN e risparmio energetico aggressivo, che può sospendere il browser. Se la sessione è scaduta, crea un nuovo codice con «Ricevi».'],
        links: [{ label: 'Risolvere un problema di connessione', href: '/it/depannage-connexion-webrtc' }]
      },
      {
        title: 'Limiti da conoscere prima di iniziare',
        paragraphs: ['I due dispositivi devono essere accesi e con la pagina aperta nello stesso momento, e la sessione dura 15 minuti. Sendlyy non è uno spazio cloud e non tiene una cronologia: se chiudi la pagina del PC prima di scaricare, i file non restano da nessuna parte.']
      }
    ],
    faq: [
      ['Serve il Bluetooth?', 'No. Sendlyy usa la rete Wi-Fi tramite WebRTC, non il Bluetooth.'],
      ['Devo installare un’app su Android?', 'No. Basta un browser recente come Chrome o Samsung Internet.'],
      ['Funziona su Samsung, Xiaomi, Pixel o Motorola?', 'Sì, purché il browser sia aggiornato e supporti WebRTC. Cambia solo l’aspetto del selettore di file.'],
      ['Posso inviare file dal PC verso Android?', 'Sì. Apri «Ricevi» sul telefono e «Invia» sul PC: i ruoli si invertono.'],
      ['I file vengono compressi?', 'No. Foto, video e documenti arrivano nel loro formato originale, senza compressione da parte di Sendlyy.'],
      ['Il telefono deve restare sbloccato durante l’invio?', 'Sì, conviene. Con lo schermo spento o il browser in background Android può mettere in pausa la pagina e fermare il trasferimento a metà.']
    ]
  },

  '/alternative-airdrop-windows': {
    updatedAt,
    eyebrow: 'Alternativa ad AirDrop',
    title: 'Alternativa ad AirDrop per Windows e Android',
    heading: 'Un’alternativa ad AirDrop tra iPhone, Windows e Android',
    description: 'AirDrop funziona solo tra dispositivi Apple. Con Sendlyy invii file e testo tra iPhone, Android, Windows e Mac dal browser, senza app e senza account.',
    lead: 'AirDrop è comodissimo finché tutti i dispositivi sono Apple. Appena entra in gioco un PC Windows o un telefono Android serve un’altra strada. Sendlyy offre un’esperienza simile nel browser: un dispositivo riceve, l’altro inquadra un codice QR e i file passano direttamente sulla rete locale.',
    steps: [
      ['Apri «Ricevi» sul dispositivo di destinazione', 'Può essere un PC Windows, un Mac, un iPhone o un Android. La pagina mostra un codice QR e un codice di 6 cifre.'],
      ['Collega il dispositivo che invia', 'Inquadra il QR con la fotocamera del telefono, oppure apri Sendlyy, scegli «Invia» e digita il codice. Da un PC puoi anche aprire il link.'],
      ['Invia file o testo', 'Scegli uno o più file, oppure scrivi un testo con «+ Aggiungi testo», e avvia l’invio.'],
      ['Ricevi e salva', 'Sul dispositivo ricevente usa «Scarica», «Scarica tutto» per i lotti o «Copia» per il testo.']
    ],
    sections: [
      {
        title: 'Perché AirDrop non arriva su Windows e Android',
        paragraphs: ['AirDrop è integrato nei sistemi Apple e usa protocolli disponibili solo su iPhone, iPad e Mac. Windows e Android hanno soluzioni proprie, come Condivisione nelle vicinanze o Quick Share, che però non dialogano in modo semplice con un iPhone. Il browser, invece, esiste su tutti i dispositivi: per questo Sendlyy lavora lì.']
      },
      {
        title: 'Sendlyy e AirDrop a confronto',
        paragraphs: ['Sono strumenti diversi con alcuni punti in comune, come il trasferimento diretto e l’assenza di un cloud intermedio.'],
        bullets: ['AirDrop: integrato nel sistema, solo dispositivi Apple', 'Sendlyy: si apre da un indirizzo web su iOS, Android, Windows, Mac e Linux', 'AirDrop: usa Wi-Fi e Bluetooth', 'Sendlyy: usa la rete locale, niente Bluetooth', 'Entrambi: i file non vengono depositati su un server']
      },
      {
        title: 'Scenari tipici tra sistemi diversi',
        paragraphs: ['Ecco dove un’alternativa multipiattaforma è davvero utile:'],
        bullets: ['Dall’iPhone al PC Windows dell’ufficio o di casa', 'Da un telefono Android al MacBook', 'Tra l’iPhone di un amico e il tuo Android', 'Da un PC Windows a un iPhone, per esempio un biglietto in PDF', 'Un link lungo dal computer al telefono, senza mandarti un messaggio']
      },
      {
        title: 'Cosa serve davvero: stessa rete e pagina aperta',
        paragraphs: ['A differenza di AirDrop, Sendlyy non crea una rete propria tra i dispositivi: devono già essere sulla stessa rete Wi-Fi e potersi raggiungere. Sulle reti per ospiti o in albergo questo spesso è bloccato; la soluzione è attivare l’hotspot di un telefono e collegarci l’altro dispositivo. Le due pagine devono restare aperte fino alla fine.'],
        links: [{ label: 'Risolvere i problemi di connessione', href: '/it/depannage-connexion-webrtc' }]
      },
      {
        title: 'Quando un’altra soluzione è più adatta',
        paragraphs: ['Se il destinatario non è disponibile in quel momento, un servizio cloud o un allegato e-mail funzionano meglio: Sendlyy richiede che entrambi i dispositivi siano online insieme. Tra soli dispositivi Apple, AirDrop resta la scelta più naturale. E per migrare un intero telefono servono gli strumenti del produttore.', 'Anche per archiviare nel tempo foto e documenti serve altro: Sendlyy non conserva copie e non tiene una cronologia degli invii, quindi una volta chiusa la pagina non c’è nulla da recuperare.'],
        links: [{ label: 'Tutte le risposte nella pagina Aiuto', href: '/it/aide' }]
      }
    ],
    faq: [
      ['Sendlyy sostituisce tutte le funzioni di AirDrop?', 'No. Copre il trasferimento diretto di file e testo nel browser, soprattutto tra sistemi diversi. Non è integrato nel menu Condividi come AirDrop.'],
      ['Funziona su Windows 11?', 'Sì, con un browser recente come Edge, Chrome o Firefox.'],
      ['Devo creare un account?', 'No. Le sessioni sono temporanee e anonime: si aprono con un codice QR o un codice di 6 cifre.'],
      ['Posso usarlo con persone lontane?', 'No. Senza relay TURN i dispositivi devono raggiungersi sulla rete locale, quindi devono trovarsi vicini e sulla stessa rete.'],
      ['I file sono cifrati?', 'Sì. Viaggiano su un canale WebRTC cifrato direttamente tra i due dispositivi.'],
      ['Posso inviare anche del testo, come con AirDrop?', 'Sì. Con «+ Aggiungi testo» invii un link o una nota, che sul dispositivo ricevente compare con il pulsante «Copia».']
    ]
  },

  '/transfert-fichier-pc-telephone': {
    updatedAt,
    eyebrow: 'PC → telefono',
    title: 'Trasferire file dal PC al telefono senza cavo',
    heading: 'Come trasferire file dal PC al telefono, iPhone o Android',
    description: 'Invia documenti, foto e archivi da un PC Windows o Mac a un iPhone o Android con Sendlyy: il telefono riceve, il PC invia. Niente cavo né account.',
    lead: 'Hai sul computer un PDF da consultare in viaggio, una foto da pubblicare dal telefono o un file da aprire sul cellulare? Con Sendlyy basta invertire i ruoli: il telefono apre la ricezione, il PC si collega con il codice e invia. Tutto avviene nei due browser, senza cavo USB e senza caricare nulla su un cloud.',
    steps: [
      ['Sul telefono: scegli «Ricevi»', 'Apri sendlyy.net nel browser del telefono e tocca «Ricevi». Compaiono un codice QR e un codice di 6 cifre.'],
      ['Sul PC: scegli «Invia» e digita il codice', 'Apri Sendlyy sul computer, scegli «Invia», inserisci il codice di 6 cifre letto sul telefono e premi «Continua».'],
      ['Sul PC: seleziona i file', 'Clicca «Scegli file», seleziona uno o più file e avvia l’invio. Tieni il telefono sbloccato con la pagina in primo piano.'],
      ['Sul telefono: scarica', 'Tocca «Scarica» sui file ricevuti, oppure «Scarica tutto» per ottenere un archivio ZIP.']
    ],
    sections: [
      {
        title: 'Invertire i ruoli: è il telefono a ricevere',
        paragraphs: ['In Sendlyy chi riceve crea la sessione e chi invia la raggiunge. Quando la destinazione è il telefono, quindi, è lui ad aprire «Ricevi». Il PC, che non ha una fotocamera comoda per leggere un QR, usa il codice di 6 cifre. Se preferisci, puoi anche aprire sul PC il link della sessione.']
      },
      {
        title: 'Dove salva i file l’iPhone',
        paragraphs: ['Su iPhone Safari salva i download nell’app File, di solito nella cartella Download. Da lì puoi aprire un PDF, spostarlo in un’altra cartella o condividerlo con un’app. Per una foto o un video, aprilo da File e usa il pulsante Condividi per salvarlo in Foto.', 'Un archivio ZIP creato con «Scarica tutto» si espande toccandolo nell’app File.']
      },
      {
        title: 'Dove salva i file Android',
        paragraphs: ['Su Android i file finiscono normalmente nella cartella Download, visibile dall’app File o Gestione file del produttore. Le immagini scaricate compaiono di solito anche nella galleria, a volte in un album Download separato. Se non trovi un file, apri la cronologia dei download del browser.', 'Alcuni browser chiedono conferma prima di scaricare un tipo di file poco comune o più file di seguito: leggi il messaggio e accetta solo se riconosci il file che hai appena inviato dal PC.']
      },
      {
        title: 'Usi pratici dal computer al telefono',
        paragraphs: ['Alcuni casi in cui il trasferimento verso il telefono fa risparmiare tempo:'],
        bullets: ['Biglietti, carte d’imbarco e prenotazioni in PDF', 'Foto ritoccate al PC da pubblicare dal telefono', 'Suonerie, file audio o podcast scaricati', 'Documenti da firmare o leggere in movimento', 'Un indirizzo o un link copiato sul PC, inviato come testo']
      },
      {
        title: 'Se il telefono perde la connessione',
        paragraphs: ['Il punto debole è quasi sempre il telefono: se si blocca lo schermo o passi a un’altra app, il browser può essere sospeso. Tieni la pagina aperta fino al termine e verifica che il telefono sia sullo stesso Wi-Fi del PC, non in 4G/5G. In una rete per ospiti, attiva l’hotspot del telefono e collega il PC a quella rete.'],
        links: [{ label: 'Guida alla risoluzione dei problemi', href: '/it/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Serve un’app sul telefono?', 'No. Basta il browser: Safari su iPhone, Chrome o un altro browser recente su Android.'],
      ['Posso mandare più file insieme?', 'Sì. Selezionali sul PC prima dell’invio; sul telefono puoi scaricarli singolarmente o con «Scarica tutto».'],
      ['Funziona con un Mac al posto del PC?', 'Sì. Qualsiasi computer con un browser recente può inviare, Windows, macOS o Linux.'],
      ['Il file viene salvato in automatico sul telefono?', 'No. Compare nella pagina di ricezione e va salvato con «Scarica»; finché non lo fai, esiste solo nella pagina aperta.'],
      ['La sessione scade?', 'Sì, dopo 15 minuti. In quel caso tocca di nuovo «Ricevi» sul telefono per ottenere un nuovo codice.'],
      ['Posso inviare una cartella intera?', 'Seleziona i file contenuti nella cartella, oppure comprimila prima in un archivio ZIP sul PC e invia quello: sul telefono arriverà come un unico file.']
    ]
  },

  '/transfert-fichier-android-iphone': {
    updatedAt,
    eyebrow: 'Android ↔ iPhone',
    title: 'Trasferire foto e file tra Android e iPhone',
    heading: 'Come trasferire foto e file tra Android e iPhone',
    description: 'Passa foto, video e file da Android a iPhone, o viceversa, con Sendlyy: due browser, un codice QR, la stessa rete Wi-Fi. Senza Bluetooth né account.',
    lead: 'Tra Android e iPhone AirDrop e Quick Share non si parlano, e mandarsi le foto via chat spesso le comprime. Con Sendlyy i due telefoni si collegano tramite il browser: uno riceve, l’altro inquadra il codice QR e i file passano direttamente, nel loro formato originale. Ideale per qualche foto o un video, non per traslocare un intero telefono.',
    steps: [
      ['Sul telefono che riceve: «Ricevi»', 'Apri sendlyy.net e tocca «Ricevi». Per foto da Android a iPhone, è l’iPhone a ricevere; per il verso opposto, l’Android.'],
      ['Sull’altro telefono: inquadra il QR', 'Apri la fotocamera, inquadra il codice QR e apri il link nel browser. Puoi anche scegliere «Invia» e digitare il codice di 6 cifre.'],
      ['Scegli foto e video', 'Tocca «Scegli file», seleziona le foto o i video dalla galleria e avvia l’invio. Tieni entrambi gli schermi accesi.'],
      ['Salva sul telefono di destinazione', 'Tocca «Scarica» su ogni file o «Scarica tutto», poi spostali nella galleria se necessario.']
    ],
    sections: [
      {
        title: 'Foto da Android a iPhone: il caso più comune',
        paragraphs: ['Sull’iPhone, Safari salva i file ricevuti nell’app File, non direttamente in Foto. Per ritrovarli nel rullino apri la foto o il video in File e usa Condividi per salvarlo in Foto. Con molte immagini, procedi a lotti: è più facile controllare che sia arrivato tutto.', 'Su Android, invece, le foto ricevute dall’iPhone finiscono di norma nella cartella Download e compaiono nella galleria dopo qualche istante.']
      },
      {
        title: 'HEIC verso Android, JPEG verso iPhone',
        paragraphs: ['Sendlyy non converte i file. Le foto Android, di solito JPEG, si aprono senza problemi sull’iPhone. Le foto iPhone in HEIC arrivano come HEIC: molti Android recenti le leggono, ma alcune gallerie più vecchie no. In quel caso puoi impostare sull’iPhone Fotocamera > Formati su «Più compatibile» per gli scatti futuri.', 'I video mantengono codec e risoluzione originali, quindi la lettura dipende dal telefono che li riceve.']
      },
      {
        title: 'Due telefoni, una sola rete',
        paragraphs: ['I due telefoni devono essere sulla stessa rete e potersi raggiungere. Se non c’è un Wi-Fi comune, o la rete isola i dispositivi, attiva l’hotspot di uno dei due telefoni e collega l’altro a quella rete. Disattiva VPN e Relay privato durante il trasferimento.'],
        links: [{ label: 'Problemi di connessione tra i due telefoni', href: '/it/depannage-connexion-webrtc' }]
      },
      {
        title: 'Per cambiare telefono usa Passa a iOS',
        paragraphs: ['Se stai passando da Android a iPhone e vuoi spostare tutto, cioè contatti, messaggi, foto, calendari e account, l’app ufficiale di Apple «Passa a iOS» è lo strumento giusto: guida la migrazione durante la configurazione del nuovo iPhone. Sendlyy non migra dati di sistema né sostituisce un backup: serve per gli invii puntuali, prima e dopo il cambio.']
      },
      {
        title: 'Perché non le chat o il Bluetooth',
        paragraphs: ['Le app di messaggistica come WhatsApp possono ridurre la qualità delle foto, a meno di inviarle come documento. Il Bluetooth tra Android e iPhone non è previsto per lo scambio di file. Sendlyy trasmette il file così com’è, senza compressione, e non richiede di registrarsi o installare nulla.']
      }
    ],
    faq: [
      ['Posso inviare da iPhone ad Android?', 'Sì. Basta aprire «Ricevi» sull’Android e «Invia» sull’iPhone: il funzionamento è identico nei due versi.'],
      ['Le foto perdono qualità?', 'No. Sendlyy non comprime: il telefono che riceve ottiene il file fornito dal selettore di quello che invia.'],
      ['Serve il Bluetooth o un cavo?', 'No. I telefoni si collegano tramite la rete Wi-Fi e il browser, con WebRTC.'],
      ['Posso trasferire contatti e messaggi?', 'No. Sendlyy trasferisce file e testo. Per migrare contatti, messaggi e account verso iPhone usa «Passa a iOS» di Apple.'],
      ['E se un telefono è in 4G e l’altro in Wi-Fi?', 'La connessione diretta in genere non riesce. Mettili sullo stesso Wi-Fi oppure collega un telefono all’hotspot dell’altro.'],
      ['Posso inviare un video lungo?', 'Sì. Il video viaggia nel suo formato originale; più è pesante, più tempo serve, quindi tieni entrambi i telefoni sbloccati e vicini al router fino alla fine.']
    ]
  },

  '/partage-texte-entre-appareils': {
    updatedAt,
    eyebrow: 'Testo tra dispositivi',
    title: 'Condividere testo e link tra telefono e PC',
    heading: 'Come condividere testo e link tra telefono e PC',
    description: 'Manda un link, un indirizzo o una nota dal telefono al PC, o viceversa, con Sendlyy: incolli il testo, lo ricevi e lo copi con un tocco. Senza account.',
    lead: 'Un link lungo aperto sul telefono da leggere sul PC, un indirizzo copiato al computer da usare nel navigatore, un codice di prenotazione: spesso finisce in una mail a se stessi. Con Sendlyy puoi incollare il testo su un dispositivo e ritrovarlo sull’altro pochi istanti dopo, pronto da copiare.',
    steps: [
      ['Sul dispositivo di destinazione: «Ricevi»', 'Il testo va da chi invia a chi riceve. Se il link deve finire sul PC, apri «Ricevi» sul PC; se deve finire sul telefono, aprilo sul telefono.'],
      ['Collega l’altro dispositivo', 'Inquadra il codice QR con il telefono oppure scegli «Invia» e digita il codice di 6 cifre.'],
      ['Scrivi o incolla il testo', 'Tocca «+ Aggiungi testo», incolla il link o scrivi la nota nel campo, poi avvia l’invio.'],
      ['Copia il testo ricevuto', 'Sul dispositivo che riceve il testo compare nel riquadro «Testo condiviso»: premi «Copia» e incollalo dove ti serve.']
    ],
    sections: [
      {
        title: 'Cosa conviene inviare come testo',
        paragraphs: ['La funzione testo è pensata per contenuti brevi che vuoi riutilizzare subito, senza doverli ridigitare. È utile soprattutto quando copiare a mano sarebbe lento o rischioso, come con un indirizzo web pieno di caratteri o un codice alfanumerico.'],
        bullets: ['URL lunghi di articoli, video o documenti condivisi', 'Indirizzi da incollare in una mappa', 'Numeri di prenotazione e codici di spedizione', 'Appunti veloci o un paragrafo da rielaborare al PC', 'Comandi o frammenti di codice da un computer all’altro']
      },
      {
        title: 'Come appare il testo sul dispositivo ricevente',
        paragraphs: ['Il testo arriva nella pagina di ricezione, separato dai file, con il pulsante «Copia». Dopo il tocco il pulsante mostra «Copiato» e puoi incollare il testo in un browser, in una mail o in un documento. Un link non si apre da solo: lo decidi tu, incollandolo nella barra degli indirizzi.']
      },
      {
        title: 'Testo e file nella stessa sessione',
        paragraphs: ['Nella stessa sessione puoi inviare file e testo, per esempio un PDF e il link della pagina da cui l’hai scaricato. Per mandare testo nel verso opposto, crea una nuova sessione scambiando i ruoli: il dispositivo che riceve deve sempre essere quello che ha aperto «Ricevi».']
      },
      {
        title: 'Prudenza con password e dati sensibili',
        paragraphs: ['Il testo viaggia cifrato direttamente tra i due dispositivi e non viene memorizzato dal server. Resta però visibile sullo schermo che lo riceve e finisce negli appunti quando lo copi. Evita di inviare password importanti o chiavi private su un computer condiviso, e chiudi la pagina quando hai finito. Per le credenziali, un gestore di password con sincronizzazione resta la scelta più sicura.']
      },
      {
        title: 'Rispetto a mandarsi un messaggio da soli',
        paragraphs: ['Scriversi una mail o un messaggio su WhatsApp funziona, ma lascia una copia nella casella o nella chat e richiede di essere connessi allo stesso account su entrambi i dispositivi. Con Sendlyy non serve alcun account e non resta cronologia. In cambio, entrambi i dispositivi devono essere vicini, sulla stessa rete e con la pagina aperta.'],
        links: [{ label: 'Se i dispositivi non si collegano', href: '/it/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Il testo resta salvato da qualche parte?', 'No. Sendlyy non conserva una cronologia: il testo esiste solo nella pagina aperta finché non la chiudi.'],
      ['Posso mandare testo dal PC al telefono?', 'Sì. Apri «Ricevi» sul telefono, «Invia» sul PC e usa «+ Aggiungi testo».'],
      ['C’è un limite di lunghezza?', 'La funzione è pensata per link, note e brevi testi. Per un documento lungo, invia direttamente il file.'],
      ['Serve un account o un’app?', 'No. Bastano i browser dei due dispositivi e la stessa rete Wi-Fi.'],
      ['Il link si apre automaticamente sul PC?', 'No. Compare come testo con il pulsante «Copia»: sei tu a decidere se aprirlo.'],
      ['Il pulsante «Copia» non funziona, cosa faccio?', 'Alcuni browser limitano l’accesso agli appunti. In quel caso seleziona il testo a mano, tenendo premuto o trascinando con il mouse, e copialo dal menu del sistema.']
    ]
  },

  '/depannage-connexion-webrtc': {
    updatedAt,
    eyebrow: 'Risoluzione problemi',
    title: 'I dispositivi non si collegano? Risolvere i problemi',
    heading: 'Risolvere i problemi di connessione tra i dispositivi',
    description: 'Sessione scaduta, reti diverse, Wi-Fi ospiti, VPN o schermo bloccato: le cause per cui Sendlyy non collega i dispositivi e come risolverle con l’hotspot.',
    lead: 'Sendlyy collega i dispositivi direttamente sulla rete locale e non usa server di inoltro (relay TURN). È ciò che mantiene i file privati, ma significa anche che i due dispositivi devono potersi raggiungere. Quando la connessione resta in attesa o fallisce, la causa è quasi sempre una di quelle descritte qui, e di solito si risolve in un minuto.',
    steps: [
      ['Crea una sessione nuova', 'Sul dispositivo che riceve torna alla pagina iniziale e tocca di nuovo «Ricevi». Usa solo il nuovo codice QR o il nuovo codice di 6 cifre.'],
      ['Controlla la rete su entrambi', 'Verifica che telefono e computer siano sulla stessa rete Wi-Fi, con lo stesso nome, e che il telefono non stia usando i dati mobili.'],
      ['Togli i filtri', 'Disattiva per qualche minuto VPN, proxy e Relay privato su entrambi i dispositivi, poi premi «Riprova».'],
      ['Se la rete isola i dispositivi, usa l’hotspot', 'Attiva l’hotspot del telefono, collega il computer a quella rete e ricomincia da «Ricevi».']
    ],
    sections: [
      {
        title: 'Riconoscere la schermata di aiuto',
        paragraphs: ['Quando la connessione diretta non riesce, Sendlyy non resta bloccato in silenzio: mostra una schermata intitolata «I due dispositivi non si trovano», con quattro consigli (stessa rete Wi-Fi, hotspot su reti per ospiti, niente VPN o Relay privato, pagina aperta e schermo acceso).', 'In fondo trovi il pulsante «Riprova», che ritenta la connessione dopo aver applicato una correzione, e il link «Guida alla risoluzione dei problemi», che porta a questa pagina. Applica un consiglio alla volta e premi «Riprova» dopo ognuno.']
      },
      {
        title: 'Sessione scaduta, reti diverse e dati mobili',
        paragraphs: ['Ogni sessione scade dopo 15 minuti. Un codice vecchio, uno screenshot del QR o un link riaperto dalla cronologia mostrano «Sessione scaduta.»: crea una nuova sessione con «Ricevi».', 'La seconda causa più frequente è la rete. Se il telefono è in 4G/5G e il PC in Wi-Fi, o se sono collegati a due Wi-Fi diversi (per esempio la rete 2,4 GHz e una rete ospiti con un altro nome), di solito non possono raggiungersi. Alcuni telefoni passano da soli ai dati mobili quando il Wi-Fi sembra lento: controlla l’icona di rete.']
      },
      {
        title: 'Wi-Fi ospiti, hotel e uffici: l’isolamento dei client',
        paragraphs: ['Molte reti pubbliche o aziendali attivano l’isolamento dei client: ogni dispositivo accede a internet, ma non può comunicare con gli altri sulla stessa rete. È una misura di sicurezza normale in alberghi, scuole, biblioteche, aeroporti e uffici. In questi casi la pagina si carica correttamente, ma la connessione diretta non parte mai. Non c’è nulla da regolare nel browser: serve un’altra rete locale.']
      },
      {
        title: 'La soluzione hotspot, passo per passo',
        paragraphs: ['L’hotspot del telefono crea una piccola rete privata in cui i due dispositivi possono vedersi. I file restano locali tra telefono e computer; la connessione dati serve solo a caricare la pagina e a mettere in contatto i dispositivi.'],
        bullets: ['Su iPhone: Impostazioni > Hotspot personale > attiva «Consenti accesso ad altri»', 'Su Android: Impostazioni > Rete e Internet (o Connessioni) > Hotspot e tethering > Hotspot Wi-Fi; il percorso varia secondo il produttore', 'Sul computer: collegati alla rete Wi-Fi del telefono con la password mostrata', 'Apri «Ricevi» sul dispositivo di destinazione e collega l’altro con il nuovo codice']
      },
      {
        title: 'VPN, proxy e Relay privato',
        paragraphs: ['Una VPN fa passare il traffico attraverso un tunnel esterno e può nascondere al browser la rete locale. Lo stesso vale per alcuni proxy aziendali, filtri antivirus del traffico web e per il Relay privato di iCloud su iPhone e Mac (Impostazioni > [il tuo nome] > iCloud > Relay privato). Disattivali temporaneamente su entrambi i dispositivi, completa il trasferimento e poi riattivali.']
      },
      {
        title: 'Browser in secondo piano, schermo bloccato e versioni datate',
        paragraphs: ['Sui telefoni il sistema sospende le pagine in background per risparmiare batteria. Se passi a un’altra app, rispondi a una chiamata o blocchi lo schermo, la connessione può fermarsi a metà. Tieni entrambe le pagine aperte e in primo piano, e disattiva il risparmio energetico aggressivo.', 'Infine, un browser molto vecchio può gestire male WebRTC: aggiorna Safari tramite gli aggiornamenti di iOS e Chrome, Edge o Firefox dai rispettivi store. Se il QR si apre dentro un’app di messaggistica, apri il link nel browser principale.'],
        links: [{ label: 'Domande frequenti nella pagina Aiuto', href: '/it/aide' }]
      }
    ],
    faq: [
      ['Perché Sendlyy non usa un server di inoltro?', 'Per mantenere i file solo tra i tuoi dispositivi. Il server fa solo da intermediario per presentare i due dispositivi e non riceve mai i file.'],
      ['L’hotspot consuma i miei dati mobili?', 'Il trasferimento dei file avviene localmente tra telefono e computer. La connessione dati serve per caricare la pagina e stabilire il collegamento; altre app del computer collegato all’hotspot possono però usare internet in background.'],
      ['Posso trasferire tra due città diverse?', 'No. Sendlyy è pensato per dispositivi vicini sulla stessa rete locale.'],
      ['Il trasferimento si ferma a metà: cosa faccio?', 'Di solito una delle due pagine è stata sospesa. Ricrea la sessione, tieni gli schermi accesi e rimanda solo i file che mancano.'],
      ['Ho seguito tutto e non funziona ancora', 'Prova l’hotspot anche se sei su una rete domestica: alcuni router hanno l’isolamento attivo. Se il problema resta, prova un altro browser aggiornato.'],
      ['Devo cambiare impostazioni del router?', 'Non è necessario. L’hotspot del telefono evita qualsiasi modifica alla rete.']
    ]
  },

  '/comparatif-localsend-pairdrop-snapdrop': {
    updatedAt,
    eyebrow: 'Confronto',
    title: 'Sendlyy, LocalSend, PairDrop o Snapdrop: quale scegliere?',
    heading: 'Sendlyy, LocalSend, PairDrop e Snapdrop: un confronto onesto',
    description: 'Confronto onesto tra quattro strumenti gratuiti per trasferire file senza cavo: installazione, rilevamento dei dispositivi, uso offline e reti bloccate.',
    lead: 'Sendlyy, LocalSend, PairDrop e Snapdrop servono tutti a inviare file da un dispositivo all’altro senza cavo e senza account. Però non funzionano allo stesso modo, e la scelta migliore dipende dalla tua situazione: puoi installare un’app? Hai internet? La tua rete lascia passare le connessioni dirette? Se cerchi un’alternativa a Snapdrop o sei indeciso tra LocalSend e PairDrop, questo confronto risponde con franchezza, anche quando un altro strumento fa meglio di Sendlyy.',
    steps: [
      ['Capisci se puoi installare un’app', 'Su un computer di lavoro, un PC condiviso o il telefono di un familiare, installare qualcosa è spesso impossibile o poco opportuno. In questo caso escludi LocalSend e scegli uno strumento che funzioni nel browser.'],
      ['Verifica se hai internet', 'Senza alcuna connessione a internet funziona solo LocalSend, perché rileva i dispositivi direttamente sulla rete locale. Sendlyy, PairDrop e Snapdrop hanno bisogno di internet per aprire la pagina e mettere in contatto i dispositivi.'],
      ['Tieni conto della rete', 'Le reti Wi-Fi per ospiti, degli hotel o aziendali bloccano spesso le connessioni dirette. In quel caso Sendlyy si rifiuta di far passare i tuoi file da un server e ti propone l’hotspot del telefono; PairDrop può usare un relay, a seconda dell’istanza.'],
      ['Fai una prova con un file piccolo', 'Qualunque strumento usi, invia prima una foto per verificare che i due dispositivi si vedano, poi avvia l’invio più pesante tenendo gli schermi accesi.']
    ],
    sections: [
      {
        title: 'La tabella di confronto',
        paragraphs: ['La tabella riassume le differenze che contano quando devi inviare un file. I quattro strumenti sono gratuiti e nessuno richiede un account. Le funzioni degli altri progetti possono cambiare: controlla il loro sito ufficiale prima di decidere.'],
        table: {
          caption: 'Confronto tra Sendlyy, LocalSend, PairDrop e Snapdrop',
          head: ['Criterio', 'Sendlyy', 'LocalSend', 'PairDrop', 'Snapdrop'],
          rows: [
            ['Installazione', 'Nessuna, nel browser', 'App su ogni dispositivo', 'Nessuna, nel browser (installabile)', 'Nessuna, nel browser'],
            ['Trovare l’altro dispositivo', 'Codice QR o codice di 6 cifre', 'Rilevamento automatico sulla rete locale', 'Rilevamento automatico, dispositivi abbinati o codice stanza', 'Rilevamento automatico sulla stessa rete'],
            ['Senza connessione a internet', 'No', 'Sì, solo rete locale', 'No', 'No'],
            ['Rete che blocca la connessione diretta', 'Nessun relay: il file non passa mai da un server', 'I dispositivi devono vedersi sulla rete locale', 'Relay possibile a seconda dell’istanza', 'Dipende dall’istanza'],
            ['Condivisione di testo', 'Sì', 'Sì', 'Sì', 'Sì'],
            ['Account', 'Nessuno', 'Nessuno', 'Nessuno', 'Nessuno'],
            ['Codice sorgente', 'Non pubblicato', 'Open source', 'Open source', 'Open source']
          ]
        }
      },
      {
        title: 'Quando scegliere Sendlyy',
        paragraphs: ['Sendlyy è adatto all’invio occasionale tra due dispositivi che non si conoscono: da un iPhone a un PC Windows, dal telefono di un amico al tuo, da un computer fisso a uno smartphone. Basta aprire il sito, inquadrare il codice QR o digitare il codice di sei cifre. Niente da installare, niente da configurare.', 'I file passano direttamente da un browser all’altro. Sendlyy non li conserva e non li inoltra tramite relay: se la rete impedisce la connessione diretta, l’invio fallisce con una spiegazione invece di transitare da un server.']
      },
      {
        title: 'Quando è meglio LocalSend',
        paragraphs: ['LocalSend è un’app open source per Windows, macOS, Linux, Android e iOS. Una volta installata sui tuoi dispositivi, li trova automaticamente e funziona anche senza internet, per esempio sulla rete di un router offline o sull’hotspot di un telefono. Per i trasferimenti quotidiani tra i tuoi dispositivi è un’ottima scelta.']
      },
      {
        title: 'Quando è meglio PairDrop o Snapdrop',
        paragraphs: ['Snapdrop ha reso popolare il trasferimento nel browser: i dispositivi che aprono la pagina sulla stessa rete compaiono automaticamente. PairDrop, progetto open source nato da Snapdrop, aggiunge l’abbinamento permanente dei dispositivi, stanze accessibili con un codice e un relay quando la connessione diretta fallisce. Se accetti che un server relay trasporti i tuoi file cifrati su una rete difficile, PairDrop può riuscire dove Sendlyy si ferma.']
      },
      {
        title: 'Cosa Sendlyy non fa',
        paragraphs: ['Sendlyy non rileva i dispositivi vicini: serve un codice QR o un codice numerico. Non funziona offline e non aggira una rete che blocca il peer-to-peer, per scelta, affinché nessun file passi da un server. In questo caso l’hotspot del telefono risolve quasi sempre il problema.'],
        links: [{ label: 'Leggi la guida alla risoluzione dei problemi', href: '/it/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Qual è lo strumento più veloce?', 'Sulla stessa rete Wi-Fi tutti e quattro usano una connessione diretta e la velocità dipende soprattutto dalla rete. Un relay, quando viene usato, è in genere più lento di una connessione diretta.'],
      ['Quale protegge meglio i miei file?', 'Tutti e quattro cifrano gli scambi. La differenza sta nel percorso: Sendlyy e LocalSend non fanno mai passare il file da un server relay.'],
      ['Posso inviare da un iPhone a un PC Windows?', 'Sì, con tutti e quattro gli strumenti. Senza installare nulla, Sendlyy, PairDrop e Snapdrop funzionano in Safari e nel browser del PC.'],
      ['Perché Sendlyy non usa un relay?', 'Un relay costa denaro e fa transitare i tuoi file da un server. Sendlyy resta gratuito e rigorosamente diretto, anche a costo di proporti un’altra soluzione di rete quando la connessione non riesce.']
    ]
  },

  '/transfert-video-iphone-pc': {
    updatedAt: '2026-12-25',
    eyebrow: 'VIDEO IPHONE → PC',
    title: 'Trasferire video da iPhone a PC senza cavo né iTunes',
    heading: 'Come trasferire video da iPhone a PC senza cavo e senza perdere qualità',
    description: 'Trasferisci video lunghi o in 4K da iPhone a un PC Windows dal browser: senza cavo, senza iTunes, senza caricarli sul cloud e in qualità originale.',
    lead: 'I video sono la cosa più difficile da tirare fuori da un iPhone. Pesano troppo per una mail, le app di messaggistica li comprimono, iCloud è pieno e l’importazione via cavo nell’app Foto di Windows tende a bloccarsi a metà di una clip lunga. Sendlyy segue un’altra strada: apri una pagina sul PC, inquadri un codice QR con l’iPhone e i video passano direttamente dal telefono al computer, in qualità originale.',
    steps: [
      ['Apri sendlyy.net sul PC', 'In Chrome o Edge sul tuo PC Windows vai su sendlyy.net. Compaiono un codice QR e un codice a 6 cifre. Lascia la scheda aperta e in vista.'],
      ['Inquadra il codice QR con l’iPhone', 'Punta la fotocamera dell’iPhone sul codice QR e tocca il link che appare: si apre in Safari. Se non riesci a inquadrarlo, apri sendlyy.net sull’iPhone e digita il codice a 6 cifre.'],
      ['Scegli i video e invia', 'Tocca il selettore dei file, apri la libreria foto e seleziona uno o più video. Tocca Invia e lascia Safari in primo piano, con lo schermo acceso, finché la barra di avanzamento non è completa.'],
      ['Scarica i video sul PC', 'Ogni video compare nella pagina del PC appena arriva. Fai clic su Scarica per salvarlo, di norma nella cartella Download di Windows.']
    ],
    sections: [
      {
        title: 'Perché i video sono più difficili da trasferire delle foto',
        paragraphs: ['Una foto pesa pochi megabyte. Un video è un’altra faccenda: secondo Apple, un minuto girato in 4K a 60 fotogrammi al secondo occupa circa 400 MB, e circa 170 MB a 30 fotogrammi al secondo. Dieci minuti di recita scolastica o di discorso a un matrimonio arrivano in fretta a diversi gigabyte.', 'È questo peso a mettere in crisi i metodi di sempre. La mail rifiuta l’allegato, WhatsApp e le altre app ricomprimono la clip, il piano gratuito di iCloud è esaurito e l’importazione via cavo può fallire per un solo file grande. Inviare il video direttamente da un dispositivo all’altro evita il passaggio da un server e l’attesa del caricamento.']
      },
      {
        title: 'Qualità originale: il file .MOV arriva com’è stato girato',
        paragraphs: ['Sendlyy non converte e non ricomprime nulla. Il PC riceve il file che l’iPhone gli consegna, di solito un .MOV registrato in HEVC (H.265), con risoluzione, frequenza dei fotogrammi e audio invariati. Con un video lungo iOS può mostrare per qualche istante la scritta «Preparazione» prima di partire: è l’iPhone che prepara il file, non Sendlyy che lo modifica.', 'L’intoppo è dal lato Windows: l’HEVC non sempre si riproduce subito. Se il video parte con l’audio ma con lo schermo nero, oppure non si apre affatto, installa le Estensioni video HEVC dal Microsoft Store o riproducilo con VLC, gratuito, che legge .MOV e HEVC senza altro.']
      },
      {
        title: 'Inviare video in 4K da diversi gigabyte',
        paragraphs: ['Sendlyy non fissa un tetto alla dimensione dei file, ma i video molto grandi dipendono dal browser e dallo spazio libero sul dispositivo che riceve. Su un PC con Chrome o Edge recente i file grandi vengono scritti su disco man mano che arrivano, invece di restare in memoria: diversi GB sono quindi possibili. Altri browser possono arrivare al limite prima.', 'Il trasferimento non prosegue in background e non riprende dopo la chiusura della pagina: prepara quindi entrambi i dispositivi prima di un invio lungo.'],
        bullets: ['Controlla che il PC abbia più spazio libero del peso complessivo dei video', 'Sull’iPhone imposta Blocco automatico su Mai per la durata dell’invio e collega il caricabatterie', 'Lascia Safari in primo piano: non cambiare app e non bloccare il telefono', 'Resta vicino al router; la banda Wi-Fi a 5 GHz è decisamente più veloce', 'Invia i video molto lunghi uno alla volta anziché venti insieme']
      },
      {
        title: 'Se iPhone e PC non riescono a collegarsi',
        paragraphs: ['Sendlyy funziona al meglio quando i due dispositivi sono sulla stessa rete Wi-Fi. Su alcune reti la connessione diretta può non riuscire: Wi-Fi ospiti o d’albergo che isola i dispositivi, una VPN attiva su uno dei due, un iPhone passato ai dati cellulare senza che te ne accorgessi. Disattiva la VPN, controlla che entrambi mostrino lo stesso nome di rete, ricarica la pagina sul PC per avere un codice nuovo e riprova.'],
        links: [{ label: 'Risolvere una connessione che non parte', href: '/it/depannage-connexion-webrtc' }]
      },
      {
        title: 'Dove passano i tuoi video e dove no',
        paragraphs: ['I video vanno dall’iPhone al PC attraverso una connessione WebRTC diretta, cifrata in transito da WebRTC. Il server di Sendlyy serve solo a far incontrare i due browser; i video non vi vengono archiviati. Non c’è un account da creare né nulla da installare, e il servizio è gratuito.', 'Una volta collegati, ciascuno dei due dispositivi può inviare all’altro. Nella stessa sessione puoi quindi mandare un file dal PC all’iPhone.']
      },
      {
        title: 'Foto o documenti invece dei video?',
        paragraphs: ['Il metodo è lo stesso, ma cambiano i dubbi: il formato HEIC per le immagini, l’app File e iCloud Drive per i documenti. Per ciascun caso c’è una guida dedicata.'],
        links: [{ label: 'Trasferire foto da iPhone a PC', href: '/it/transfert-photo-iphone-pc' }, { label: 'Trasferire file da iPhone a PC', href: '/it/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['Il video perde qualità durante il trasferimento?', 'No. Sendlyy non lo ricomprime e non lo converte. Un video 4K in HEVC resta un file .MOV 4K in HEVC anche sul PC.'],
      ['Quanto può essere grande un video?', 'Non c’è un tetto fisso. Dipende dal browser e dallo spazio libero sul disco del PC. Con Chrome o Edge recente diversi GB sono possibili; oltre, conviene inviare i video uno alla volta.'],
      ['Posso bloccare l’iPhone o cambiare app durante l’invio?', 'No. iOS mette in pausa Safari in background e il trasferimento si interrompe. Lascia la pagina in primo piano e lo schermo acceso fino alla fine.'],
      ['Perché su Windows il video non mostra le immagini?', 'Il file è integro, ma a Windows manca il codec HEVC. Installa le Estensioni video HEVC dal Microsoft Store oppure apri il video con VLC.'],
      ['I video vengono cancellati dall’iPhone?', 'No. Il PC riceve una copia. Gli originali restano nella libreria foto finché non li elimini tu.'],
      ['Funziona se i miei video sono su iCloud?', 'Sì, ma con «Ottimizza spazio iPhone» attivo l’iPhone deve prima scaricare l’originale da iCloud, e può volerci un po’ prima che l’invio cominci.']
    ]
  }
};
