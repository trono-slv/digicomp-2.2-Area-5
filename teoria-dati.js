/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Teoria a schede: DigComp 2.2 — Area 5 · Risolvere problemi. */
window.TEORIA = {
  titolo: "DigComp 2.2 · Area 5 — Risolvere problemi",
  sottotitolo: "Risolvere problemi tecnici, scegliere gli strumenti digitali adatti ai bisogni, usare la tecnologia in modo creativo e migliorare le proprie competenze. Le schede seguono le quattro competenze dell'area.",
  area: "digcomp",
  etichettaArea: "DigComp 2.2",
  qualifica: "Formatore · Competenze digitali",
  test: "index.html",
  aree: [
    {
      titolo: "5.1 Risolvere problemi tecnici",
      icona: "🔧",
      descrizione: "Un metodo per affrontare i guasti più comuni di computer, telefono, rete e stampante.",
      schede: [
        { titolo: "Il metodo per risolvere un problema", sintesi: "Prima osservare, poi agire",
          html: "<ol class='tt-steps'><li><b>Descrivi il problema</b>: che cosa succede, da quando, dopo quale azione, con quale messaggio di errore.</li><li><b>Controlla le cose semplici</b>: alimentazione, cavi, connessione, volume, batteria.</li><li><b>Riavvia</b> il programma o il dispositivo: risolve molti blocchi temporanei.</li><li><b>Cerca l'errore</b>: copia il testo esatto del messaggio e cercalo nella guida ufficiale o nel supporto del produttore.</li><li><b>Prova una soluzione alla volta</b> e verifica se ha funzionato.</li><li><b>Chiedi aiuto</b> a un tecnico o al supporto ufficiale se non riesci, spiegando che cosa hai già provato.</li></ol><p>Diffida delle «soluzioni» che chiedono di installare programmi sconosciuti o di dare l'accesso remoto a chi ti contatta per primo.</p>",
          ricorda: ["Descrivi, controlla il semplice, riavvia", "Cerca il messaggio di errore esatto", "Una soluzione alla volta"] },
        { titolo: "Computer e telefono", sintesi: "Lentezza, blocchi, spazio pieno",
          html: "<div class='tt-kv'><b>Programma bloccato</b><span>chiudilo con Gestione attività (Ctrl+Maiusc+Esc su Windows) o «Uscita forzata» (Cmd+Opzione+Esc su Mac)</span><b>Dispositivo lento</b><span>chiudi app aperte, riavvia, libera spazio, controlla gli aggiornamenti e la presenza di malware</span><b>Memoria piena</b><span>cancella file inutili e duplicati, sposta foto e video su cloud o disco esterno, svuota cestino e cache</span><b>Batteria che dura poco</b><span>riduci luminosità, attiva il risparmio energetico, controlla quali app consumano di più</span><b>App che non funziona</b><span>aggiornala, svuota la cache, reinstallala</span></div><p>Prima di interventi importanti (ripristino, formattazione) fai sempre un <b>backup</b>.</p>",
          ricorda: ["Ctrl+Maiusc+Esc per chiudere un programma bloccato", "Libera spazio e aggiorna", "Backup prima del ripristino"] },
        { titolo: "Connessione, stampante e periferiche", sintesi: "I guasti più frequenti in ufficio",
          html: "<ul><li><b>Internet non funziona</b>: controlla se il problema riguarda un solo dispositivo o tutti; verifica Wi-Fi attivo e modalità aereo; riavvia il router (spegni, attendi qualche secondo, riaccendi).</li><li><b>Video che si blocca in videochiamata</b>: avvicinati al router o usa il cavo, chiudi altri programmi che usano la rete, spegni la webcam se serve.</li><li><b>Stampante che non stampa</b>: carta, toner o inchiostro, inceppamenti, coda di stampa, stampante predefinita giusta, collegamento alla rete.</li><li><b>Periferica non riconosciuta</b> (mouse, chiavetta, webcam): prova un'altra porta, controlla i driver, riavvia.</li><li><b>Audio assente</b>: dispositivo di uscita corretto, volume, cuffie collegate.</li></ul>",
          ricorda: ["Un dispositivo o tutti?", "Riavvia il router", "Stampante: carta, toner, coda, predefinita"] },
        { titolo: "Dove trovare aiuto", sintesi: "Fonti affidabili per risolvere",
          html: "<ul><li><b>Guide ufficiali</b> e pagine di supporto del produttore (Microsoft, Apple, Google, produttore della stampante).</li><li><b>Forum e comunità</b> ufficiali, dove altri utenti hanno avuto lo stesso problema.</li><li><b>Video tutorial</b> di canali affidabili.</li><li><b>Assistenti di IA</b> per capire un messaggio di errore, verificando sempre la risposta.</li><li>L'<b>assistenza tecnica</b> interna o del produttore.</li></ul><p>Quando chiedi aiuto, indica modello del dispositivo, sistema operativo, messaggio di errore e passi già provati: farai risparmiare tempo a tutti.</p>",
          ricorda: ["Prima le guide ufficiali", "Verifica le risposte dell'IA", "Dai al tecnico tutte le informazioni"] }
      ]
    },
    {
      titolo: "5.2 Bisogni e risposte tecnologiche",
      icona: "🎯",
      descrizione: "Scegliere dispositivi, programmi e servizi adatti a ciò che serve davvero.",
      schede: [
        { titolo: "Partire dal bisogno", sintesi: "Prima il problema, poi lo strumento",
          html: "<p>Per scegliere uno strumento digitale chiediti:</p><ul><li><b>Che cosa devo fare?</b> (scrivere, calcolare, comunicare, vendere, organizzare)</li><li><b>Chi lo userà?</b> Quante persone, con quali competenze?</li><li><b>Dove?</b> In ufficio, in mobilità, da casa.</li><li><b>Con quali dati?</b> Personali, riservati, da condividere.</li><li><b>Quanto costa?</b> Prezzo, abbonamento, formazione, manutenzione.</li><li><b>È compatibile</b> con i dispositivi e i programmi che già uso?</li></ul><p>Uno strumento nuovo non è sempre la soluzione: a volte basta usare meglio quello che c'è già.</p>",
          ricorda: ["Prima il bisogno, poi lo strumento", "Chi, dove, con quali dati, quanto costa", "Usare meglio ciò che c'è già"] },
        { titolo: "Scegliere dispositivi e software", sintesi: "Criteri pratici",
          html: "<div class='tt-kv'><b>Sistemi operativi</b><span>per computer Windows, macOS, Linux; per telefono Android e iOS</span><b>Dispositivi</b><span>portatile per lavorare in mobilità, tablet per leggere e presentare, smartphone per comunicare</span><b>Software</b><span>installato sul computer oppure web/cloud, a pagamento, in abbonamento, gratuito o open source</span><b>App</b><span>si cercano e installano dagli store ufficiali (Google Play, App Store), leggendo recensioni e permessi</span></div><p>Valuta anche: aggiornamenti garantiti, assistenza, sicurezza, accessibilità, impatto ambientale (durata, riparabilità, ricondizionati).</p>",
          ricorda: ["Windows, macOS, Linux; Android e iOS", "App solo dagli store ufficiali", "Aggiornamenti, assistenza, durata"] },
        { titolo: "Soluzioni digitali di tutti i giorni", sintesi: "Esempi di bisogni e risposte",
          html: "<ul><li>Accedere ai file da più luoghi → <b>cloud</b>.</li><li>Inserire dati in più persone in tempo reale → <b>foglio di calcolo condiviso</b> o modulo online.</li><li>Ridurre errori nella compilazione → <b>moduli</b> con campi obbligatori e menu a tendina.</li><li>Organizzare compiti e scadenze di un gruppo → <b>gestione progetti</b> (Trello, Planner).</li><li>Pagare e farsi pagare → pagamenti digitali, POS, <b>portafoglio digitale</b> (wallet) sul telefono.</li><li>Condividere la connessione del telefono → <b>hotspot</b>.</li><li>Aprire un link da un foglio stampato → <b>codice QR</b> letto con la fotocamera.</li><li>Persone con disabilità → tecnologie assistive (screen reader, comandi vocali, sottotitoli).</li></ul>",
          ricorda: ["Più luoghi → cloud", "Meno errori → moduli con controlli", "Disabilità → tecnologie assistive"] },
        { titolo: "Tecnologie emergenti", sintesi: "IA, IoT, realtà aumentata",
          html: "<ul><li><b>Intelligenza artificiale</b>: assistenti, traduzione, riconoscimento vocale e di immagini, generazione di testi. È un settore dell'informatica che sviluppa sistemi capaci di svolgere compiti che richiedono intelligenza.</li><li><b>Internet delle cose</b> (IoT): oggetti connessi (termostati, telecamere, sensori, elettrodomestici) che comunicano tra loro; utili, ma da proteggere (password, aggiornamenti) perché ampliano i rischi.</li><li><b>Realtà aumentata e virtuale</b> per formazione, manutenzione, turismo, vendita.</li><li>Prima di adottare una tecnologia nuova, valuta benefici reali, costi, sicurezza e competenze necessarie.</li></ul>",
          ricorda: ["IA = sistemi che svolgono compiti «intelligenti»", "IoT = oggetti connessi, da proteggere", "Valuta benefici, costi e rischi"] }
      ]
    },
    {
      titolo: "5.3 Usare in modo creativo le tecnologie",
      icona: "💡",
      descrizione: "Innovare processi, creare soluzioni, lavorare in gruppo per trovare idee.",
      schede: [
        { titolo: "Innovare con il digitale", sintesi: "Migliorare il modo di lavorare",
          html: "<p>Usare la tecnologia in modo creativo significa trovare modi nuovi per risolvere problemi o migliorare attività: non solo usare uno strumento, ma ripensare il processo.</p><ul><li>Analizza il processo attuale e individua passaggi lenti, ripetitivi o soggetti a errori.</li><li>Immagina come il digitale può semplificarli: automazioni, moduli online, prenotazioni, pagamenti digitali, archivi condivisi.</li><li>Prova la soluzione in piccolo, raccogli opinioni, correggi.</li><li>Dopo l'adozione, <b>valuta i risultati</b>: tempi, errori, soddisfazione.</li></ul><p>Esempi: un negozio che apre un e-commerce, un'associazione che raccoglie iscrizioni con un modulo online, una scuola che crea un archivio digitale di lavori degli studenti.</p>",
          ricorda: ["Ripensare il processo, non solo lo strumento", "Provare in piccolo", "Valutare i risultati dopo"] },
        { titolo: "Creatività e lavoro di gruppo", sintesi: "Idee, prototipi, condivisione",
          html: "<ul><li><b>Brainstorming</b> con lavagne digitali (Miro, Padlet) per raccogliere idee da tutti.</li><li><b>Design thinking</b>: capire le persone, definire il problema, generare idee, costruire un prototipo, testarlo.</li><li><b>Modelli</b> (template) per partire velocemente e mantenere coerenza.</li><li>Strumenti creativi: grafica (Canva), video, podcast, siti web semplici, app senza codice (no-code).</li><li>L'IA generativa può proporre idee e bozze, ma la scelta e la responsabilità restano delle persone.</li><li>Le <b>hackathon</b> sono eventi in cui gruppi sviluppano in poco tempo soluzioni a un problema.</li></ul>",
          ricorda: ["Lavagne digitali per le idee", "Design thinking: capire, definire, ideare, prototipare, testare", "L'IA propone, le persone scelgono"] },
        { titolo: "Automatizzare le attività ripetitive", sintesi: "Far lavorare il computer per te",
          html: "<ul><li>Regole e filtri della posta che smistano i messaggi.</li><li>Risposte automatiche e modelli di email.</li><li>Formule e formattazione condizionale nei fogli di calcolo.</li><li>Promemoria e calendari condivisi.</li><li>Automazioni del telefono (Comandi rapidi, routine) e servizi che collegano app diverse.</li></ul><p>Prima di automatizzare, verifica che il processo sia corretto: automatizzare un errore lo moltiplica.</p>",
          ricorda: ["Filtri, modelli, formule, promemoria", "Automatizzare solo processi corretti"] }
      ]
    },
    {
      titolo: "5.4 Divari di competenze digitali",
      icona: "📈",
      descrizione: "Riconoscere cosa ci manca, aggiornarsi, aiutare gli altri.",
      schede: [
        { titolo: "Riconoscere i propri limiti", sintesi: "Sapere cosa non si sa",
          html: "<ul><li>Le tecnologie cambiano in fretta: tutti hanno qualcosa da imparare.</li><li>Difficoltà ricorrenti con uno strumento indicano spesso una <b>competenza da sviluppare</b>, non una mancanza personale.</li><li>Uno strumento di autovalutazione come il quadro <b>DigComp</b> aiuta a capire il proprio livello (da base ad altamente specializzato) nelle cinque aree.</li><li>In Europa esistono strumenti per misurare e certificare le competenze digitali; in Italia iniziative come «Repubblica Digitale» e i punti di facilitazione digitale aiutano i cittadini.</li></ul>",
          ricorda: ["Tutti hanno qualcosa da imparare", "DigComp per autovalutarsi", "Esistono punti di facilitazione digitale"] },
        { titolo: "Aggiornarsi sempre", sintesi: "Imparare a imparare",
          html: "<ul><li>Corsi online (anche gratuiti), webinar, tutorial, guide ufficiali.</li><li>Comunità di pratica e colleghi esperti.</li><li>Imparare facendo: provare le funzioni nuove su un file di prova.</li><li>Darsi obiettivi concreti: una funzione nuova a settimana.</li><li>Leggere le novità degli strumenti che si usano di più.</li></ul><p>Il miglioramento continuo è una competenza in sé: chi impara a imparare si adatta meglio ai cambiamenti.</p>",
          ricorda: ["Corsi, tutorial, comunità", "Imparare facendo su file di prova", "Obiettivi piccoli e costanti"] },
        { titolo: "Il divario digitale", sintesi: "Non tutti hanno le stesse opportunità",
          html: "<p>Il <b>divario digitale</b> (digital divide) è la differenza tra chi può usare le tecnologie digitali e chi no, per mancanza di:</p><ul><li><b>accesso</b>: connessione, dispositivi;</li><li><b>competenze</b>: saper usare servizi e strumenti;</li><li><b>motivazione</b> o fiducia.</li></ul><p>Colpisce spesso anziani, persone con basso reddito, aree interne, persone con disabilità. Aiutare un familiare o un collega a usare un servizio, con pazienza e senza sostituirsi a lui, è una forma concreta di inclusione.</p>",
          ricorda: ["Accesso, competenze, motivazione", "Colpisce anziani e aree interne", "Aiutare senza sostituirsi"] }
      ]
    }
  ]
};
