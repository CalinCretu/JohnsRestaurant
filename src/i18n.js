import { createI18n } from 'vue-i18n'

const messages = {
  it: {
    // Titolo e descrizione di ogni pagina: il sito e' una single-page application,
    // quindi il <head> viene riscritto lato client da src/utils/head.js.
    // Il testo di "home" ripete quello di index.html: cosi' non cambia
    // al primo caricamento.
    seo: {
      home_title: "John's Restaurant Todi · Ristorante di cucina umbra e italiana",
      home_desc: "Ristorante a Todi, in Umbria, dello chef John Paterson: piatti al tartufo, pasta, carni e vini del territorio. Via Altobello Chiaravalle 88. Prenota un tavolo.",
      menu_title: "Menù: tartufo e cucina umbra · John's Restaurant Todi",
      menu_desc: "Il menù di John's Restaurant a Todi: antipasti, primi, secondi e dolci della tradizione umbra e italiana, con materie prime del territorio.",
      vini_title: "Carta dei vini umbri e italiani · John's Restaurant Todi",
      vini_desc: "La carta dei vini di John's Restaurant a Todi: etichette dell'Umbria e del resto d'Italia, scelte per accompagnare i piatti dello Chef.",
      speciali_title: "Cenone di Capodanno, Natale, Pasqua a Todi · John's Restaurant",
      speciali_desc: "Cenone di Capodanno a Todi il 31 dicembre 2026: menù completo a 100 € a persona da John's Restaurant. Anche menù di Natale, Pasqua e San Valentino.",
      tartufo_title: "Dove mangiare il tartufo a Todi · John's Restaurant",
      tartufo_desc: "Piatti al tartufo a Todi da John's Restaurant: cacio e pepe con tartufo, tagliolini al tartufo nero di Norcia, cuori di burrata, tagliata. Prezzi e prenotazioni.",
      school_title: "Corsi di cucina a Todi, Umbria · Chef John Paterson",
      school_desc: "Corsi di cucina a Todi con lo chef John Paterson: giornate per gruppi, lezioni esclusive per due e pranzo con amici, con degustazione. Da 100 € a persona.",
      gruppi_title: "Ristorante per gruppi ed eventi a Todi · John's Restaurant",
      gruppi_desc: "Compleanni, cene aziendali e gruppi a Todi: 30 posti in sala, 20 in veranda e 40 all'esterno. Cucina umbra dello chef John Paterson. Chiedi disponibilità.",
      contacts_title: "Prenota, orari e indirizzo · John's Restaurant Todi",
      contacts_desc: "Prenota da John's Restaurant a Todi: Via Altobello Chiaravalle 88, tel. 340 8184775. Aperto da martedì a domenica, pranzo e cena. Domande frequenti e mappa.",
      asporto_title: "Menù d'asporto di Capodanno · John's Restaurant, Todi",
      asporto_desc: "Componi il tuo Capodanno: scegli i piatti e ordina su WhatsApp entro la sera del 30 dicembre. Ritiro il 31 dicembre dalle 18:00 alle 19:00.",
      notfound_title: "Pagina non trovata · John's Restaurant, Todi",
      notfound_desc: "La pagina che cerchi non esiste o è stata spostata. Torna alla home di John's Restaurant, Todi."
    },
    buttons: {
      prenotazioni: "Prenota Ora"
    },
    home: {
      gallery_eyebrow: "Galleria",
      gallery_title: "Le nostre specialità",
      cuisine_eyebrow: "La nostra cucina",
      cuisine_title: "Menù & Cantina",
      cuisine_text: "Piatti della tradizione umbra e italiana, materie prime locali e una selezione di vini del territorio.",
      reserve_eyebrow: "Vi aspettiamo",
      reserve_title: "Prenota un tavolo"
    },
    notfound: {
      title: "Pagina non trovata",
      text: "La pagina che cerchi non esiste o è stata spostata.",
      button: "Torna alla Home"
    },
    testimonials: {
      eyebrow: "Dicono di noi",
      title: "Le voci dei nostri ospiti"
    },
    header: {
      home: "Home",
      menu: "Menù",
      vini: "Vini",
      speciali: "Speciali",
      tartufo: "Tartufo",
      scuola: "Scuola di Cucina",
      scuola_button: "Scuola",
    },
    benvenuti: {
      title: "Cucina umbra e tartufo, dalle mani dello chef John Paterson",
      place: "Ristorante a Todi · Umbria"
    },
    place: {
      eyebrow: "Dove siamo",
      title: "Un ristorante a Todi, tra le colline umbre",
      p1: "Siamo in Via Altobello Chiaravalle 88, appena fuori dal centro di Todi: un locale tranquillo, con tavoli all'aperto e vista sulle colline nella bella stagione.",
      p2: "In cucina c'è lo chef John Paterson, in sala Elena. Nel menù trovi i sapori dell'Umbria: cacio e pepe con tartufo, tagliolini al tartufo nero di Norcia, strangozzi con porcini e salsicce locali, gnocchetti al sugo di cinghiale e tagliate di carne, con vini umbri e italiani.",
      p3: "Siamo aperti a pranzo e a cena, da martedì a domenica. Organizziamo anche corsi di cucina a Todi per coppie, amici e gruppi.",
      school: "Corsi di cucina",
      truffle: "I piatti al tartufo"
    },
    form: {
      title: "Prenota un Tavolo",
      lead: "Compila il modulo: verrai reindirizzato su WhatsApp con la richiesta già pronta.",
      name: "Nome",
      name_ph: "Il tuo nome",
      phone: "Telefono",
      phone_ph: "+39 340 000 0000",
      date: "Data",
      time: "Ora",
      guests: "Numero di persone",
      guests_ph: "Es. 2",
      submit: "Prenota",
      sent: "Ti abbiamo reindirizzato su WhatsApp per completare la prenotazione. A presto!"
    },
    asporto: {
      eyebrow: "Menù d'asporto",
      title: "Componi il tuo Capodanno",
      lead: "Scegli i piatti e le porzioni, poi invia l'ordine su WhatsApp.",
      deadline: "Ordini entro la sera del 30 dicembre",
      pickup: "Ritiro il 31 dicembre dalle 18:00 alle 19:00",
      closed: "Gli ordini per l'asporto di Capodanno sono chiusi. Grazie e buon anno!",
      less: "Togli una porzione",
      more: "Aggiungi una porzione",
      your_order: "Il tuo ordine",
      empty: "Non hai ancora scelto nessun piatto.",
      total: "Totale",
      name: "Nome e cognome",
      notes: "Note o allergie (facoltativo)",
      submit: "Invia ordine su WhatsApp",
      confirm: "Si aprirà WhatsApp con l'ordine già scritto: premi invio. L'ordine è valido dopo la nostra conferma.",
      sent: "Ci sei quasi: premi invio su WhatsApp. L'ordine è valido dopo la nostra conferma.",
      go: "Vai all'ordine",
      clear: "Svuota ordine",
      allergy: "Allergie o intolleranze? Chiedici gli allergeni dei piatti su WhatsApp prima di ordinare e segnalale nelle note. La nostra cucina non può garantire al 100% l'assenza di glutine.",
      notice_title: "Capodanno: menù d'asporto",
      notice_cta: "Ordina ora"
    },
    gruppi: {
      link: "Gruppi ed eventi",
      title: "Ristorante per gruppi ed eventi a Todi",
      lead: "Compleanni, ricorrenze, cene aziendali e gruppi in viaggio: ci trovi appena fuori dal centro di Todi, con la cucina umbra dello chef John Paterson.",
      img: "La sala di John's Restaurant a Todi preparata per un corso di cucina di gruppo",
      spaces: "Gli spazi",
      room: "in sala", veranda: "in veranda", outside: "all'esterno, nella bella stagione",
      how: "Come funziona",
      p1: "Scrivici la data, il numero di persone e l'occasione. Ti rispondiamo con la disponibilità e parliamo insieme del menù: puoi prendere spunto dalla nostra carta e dai menù delle feste.",
      p2: "Vuoi qualcosa di diverso? Il gruppo può cucinare insieme allo chef John e poi pranzare con i piatti preparati.",
      ask: "Chiedi disponibilità su WhatsApp",
      msg: "Buongiorno, vorrei organizzare un pranzo o una cena di gruppo.\nData:\nNumero di persone:\nOccasione:",
      menus: "Menù delle feste"
    },
    tartufo: {
      title: "Dove mangiare il tartufo a Todi",
      lead: "Da John's Restaurant il tartufo è protagonista: nella pasta, con la burrata e sulla carne. Ecco i piatti al tartufo del nostro menù.",
      img: "Ravioli in crema con tartufo nero, piatto di John's Restaurant a Todi",
      dishes: "I nostri piatti al tartufo",
      note: "Piatti e prezzi del menù attuale. La disponibilità può variare con la stagione.",
      why: "Il tartufo secondo lo chef John",
      p1: "Il tartufo nero di Norcia è uno dei sapori simbolo dell'Umbria. Lo chef John Paterson, che cucina in Umbria dal 2000, lo abbina a pochi ingredienti: pecorino e pepe nei tagliolini, burrata e parmigiano nei cuori ripieni.",
      p2: "Il ristorante è in Via Altobello Chiaravalle 88, appena fuori dal centro di Todi. Siamo aperti da martedì a domenica, a pranzo e a cena.",
      menu: "Menù completo"
    },
    contatti: {
      title: "Contatti",
      address: "Indirizzo",
      faq: "Domande frequenti",
      english: "Si parla inglese · We speak English"
    },
    orari: {
      title: "Orari",
      paragraph: "Lunedì chiuso",
      days: "Martedì - Domenica"
    },
    mappe: {
      title: "Mappe",
      paragraph: "Clicca qui per trovarci"
    },
    storia: {
      title: "La nostra Storia",
      paragraph: "Ho iniziato a cucinare nel 1980 in Cumbria, al confine con la Scozia. È stato il posto perfetto per iniziare la mia carriera poiché la cucina locale è caratterizzata da una forte identità, mi ha insegnato l'uso di erbe selvatiche e spezie, cosa che ancora oggi amo fare nei nostri piatti locali in Umbria. Dopo aver lavorato a Londra per quindici anni, un'opportunità che mi ha cambiato la vita mi ha permesso di gestire una scuola di cucina in Umbria. Era l'anno 2000 ed insieme alla mia adorabile moglie Elena ho avuto l'opportunità di gestire ristoranti di successo a Todi, inclusa la mia Antica Osteria de la Valle (per 8 anni) e La Cantina del Mercataccio, che oggi non gestiamo più: ci trovi solo da John's Restaurant. Nove anni fa abbiamo iniziato la nostra avventura nel realizzare il sogno di aprire il nostro ristorante e scuola di cucina per condividere la mia conoscenza dei piatti e degli ingredienti locali. Non vedo l'ora di accogliere di nuovo i nostri clienti e, se è la vostra prima volta qui, desideriamo rendere l'esperienza indimenticabile."
    },
    menu: {
      title: "Benvenuti",
      paragraph: " Al momento dell'ordinazione si chiede alla gentile clientela di informare il cameriere sull'eventuale presenza di allergie o intolleranze ad ingredienti specifici. Lo chef provvederà poi a fornirvi un menù specifico.",
      secondTitle: "Nel caso di Celiachia",
      secondParagraph: "La nostra cucina non può garantire al 100% l'assenza di glutine."
    },
    speciali: {
      title: "Menù per le feste a Todi",
      subtitle: "Eventi e ricorrenze",
      paragraph: "Qui trovi il cenone del 31 dicembre 2026, il menù di Natale e alcuni menù delle feste passate.",
      changes: "I menù degli anni scorsi sono esempi: piatti e prezzi cambiano ogni volta. Chiedici il menù aggiornato quando prenoti.",
      gallery: "Le locandine degli anni scorsi",
      zoom_hint: "Tocca due volte o pizzica per ingrandire"
    },
    // Etichette lette solo dagli screen reader o mostrate al posto di un'icona.
    a11y: {
      close: "Chiudi",
      open_menu: "Apri il menu di navigazione"
    },
    cards: {
      menu: "Menù",
      vini: "Vini",
      click: "Clicca qui"
    },
    school: {
      school_title: "Scuola di Cucina a Todi",
      school_para_1: "Scopri il gusto dell'Italia con noi! Lezioni di cucina esclusive con degustazioni dei piatti preparati insieme al nostro Chef John Paterson.",
      book: "Chiedi una data su WhatsApp",
      book_msg: "Buongiorno, vorrei informazioni sui corsi di cucina.\nFormula:\nData:\nNumero di persone:",
      school_para_2: "Puoi consultare le varie offerte che abbiamo a disposizione e chiamarci per avere altri dettagli o richieste.",
      note_1: "Max 20 Persone",
      note_2: "Max 2 persone",
      note_3: "Min 4 persone",
      price: "a persona",
      card_title_1: "Giornata di Cucina",
      card_title_2: "Corso di Cucina Esclusivo",
      card_title_3: "Pranzo con Amici",
      card_subtitle_1: "Per gruppi da 8 persone in su",
      card_subtitle_2: "Per 1 o 2 persone",
      card_subtitle_3: "Per minimo 4 persone",
      card_text_1: "Prima la dimostrazione dello chef John, poi si cucina tutti insieme: aperitivo di benvenuto con antipasti, primo, secondo e dolce, il tutto accompagnato da vino.",
      card_text_2: "Scopri il gusto del territorio con le nostre lezioni di cucina guidate dallo Chef John Paterson, che ti accompagnerà nella preparazione di deliziosi piatti locali.",
      card_text_3: "Unitevi ai vostri amici e familiari per un'esperienza di cucina unica e divertente! Lo Chef John Paterson vi guiderà nella preparazione di un menu completo, condiviso e gustato insieme. Una giornata da ricordare!",
    }
  },
  en: {
    seo: {
      home_title: "John's Restaurant Todi · Umbrian & Italian Restaurant, Umbria",
      home_desc: "English-speaking restaurant in Todi, Umbria, by Chef John Paterson: truffle dishes, pasta, meat and Umbrian wines. Via Altobello Chiaravalle 88. Book a table.",
      menu_title: "Menu: Truffle & Umbrian Dishes · John's Restaurant Todi",
      menu_desc: "The menu at John's Restaurant in Todi: starters, first and main courses and desserts from the Umbrian and Italian tradition, with local produce.",
      vini_title: "Umbrian & Italian Wine List · John's Restaurant Todi",
      vini_desc: "The wine list at John's Restaurant in Todi: labels from Umbria and the rest of Italy, chosen to match the Chef's dishes.",
      speciali_title: "Christmas, New Year's & Easter Menus in Todi · John's Restaurant",
      speciali_desc: "New Year's Eve dinner in Todi on 31 December 2026: full menu at €100 per person at John's Restaurant. Also Christmas, Easter and Valentine's menus.",
      tartufo_title: "Where to Eat Truffles in Todi, Umbria · John's Restaurant",
      tartufo_desc: "Truffle dishes in Todi at John's Restaurant: cacio e pepe with truffle, tagliolini with black Norcia truffle, burrata ravioli, sliced steak. Prices and booking.",
      school_title: "Cooking Classes in Todi, Umbria · Chef John Paterson",
      school_desc: "Cooking classes in English in Todi, Umbria, with Chef John Paterson: group days, private lessons for two and lunch with friends. From €100 per person.",
      gruppi_title: "Group Dining & Events in Todi, Umbria · John's Restaurant",
      gruppi_desc: "Birthdays, company dinners and groups in Todi: 30 seats indoors, 20 in the veranda, 40 outside. Umbrian cooking by Chef John Paterson. Ask for availability.",
      contacts_title: "Book a Table, Hours & Address · John's Restaurant Todi",
      contacts_desc: "Book at John's Restaurant in Todi: Via Altobello Chiaravalle 88, tel. +39 340 8184775. Open Tuesday to Sunday for lunch and dinner. FAQ and map.",
      asporto_title: "New Year's Eve takeaway · John's Restaurant, Todi",
      asporto_desc: "Choose your dishes and order on WhatsApp by the evening of 30 December. Collection on 31 December from 18:00 to 19:00.",
      notfound_title: "Page not found · John's Restaurant, Todi",
      notfound_desc: "The page you are looking for does not exist or has been moved. Go back to the John's Restaurant home page, Todi."
    },
    buttons: {
      prenotazioni: "Book Now"
    },
    home: {
      gallery_eyebrow: "Gallery",
      gallery_title: "Our Specialities",
      cuisine_eyebrow: "Our Cuisine",
      cuisine_title: "Menu & Wine",
      cuisine_text: "Umbrian and Italian classics made with local produce, paired with a curated selection of regional wines.",
      reserve_eyebrow: "We look forward to seeing you",
      reserve_title: "Book a table"
    },
    notfound: {
      title: "Page not found",
      text: "The page you're looking for doesn't exist or has been moved.",
      button: "Back to Home"
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What our guests say"
    },
    header: {
      home: "Home",
      menu: "Menu",
      vini: "Wines",
      speciali: "Special menus",
      tartufo: "Truffle",
      scuola: "Cooking School",
      scuola_button: "School",
    },
    benvenuti: {
      title: "Umbrian cooking and truffles by Chef John Paterson",
      place: "Restaurant in Todi · Umbria"
    },
    place: {
      eyebrow: "Where we are",
      title: "A restaurant in Todi, among the Umbrian hills",
      p1: "You will find us at Via Altobello Chiaravalle 88, just outside the centre of Todi: a quiet restaurant with outdoor tables and views of the hills in the warm season.",
      p2: "Chef John Paterson is in the kitchen and Elena looks after the dining room. The menu is all about Umbria: cacio e pepe with truffle, tagliolini with black Norcia truffle, strangozzi with porcini and local sausages, gnocchetti with wild boar and sliced steaks, with Umbrian and Italian wines.",
      p3: "We speak English. We are open for lunch and dinner, Tuesday to Sunday. We also run cooking classes in Todi, in English, for couples, friends and groups.",
      school: "Cooking classes",
      truffle: "Our truffle dishes"
    },
    form: {
      title: "Book a Table",
      lead: "Fill in the form: you will be redirected to WhatsApp with your request ready to send.",
      name: "Name",
      name_ph: "Your name",
      phone: "Phone",
      phone_ph: "+39 340 000 0000",
      date: "Date",
      time: "Time",
      guests: "Number of guests",
      guests_ph: "e.g. 2",
      submit: "Book",
      sent: "We have redirected you to WhatsApp to complete your booking. See you soon!"
    },
    asporto: {
      eyebrow: "Takeaway menu",
      title: "Create your New Year's Eve",
      lead: "Choose your dishes and portions, then send the order on WhatsApp.",
      deadline: "Order by the evening of 30 December",
      pickup: "Collection on 31 December from 18:00 to 19:00",
      closed: "New Year's Eve takeaway orders are now closed. Thank you and happy New Year!",
      less: "Remove one portion",
      more: "Add one portion",
      your_order: "Your order",
      empty: "You have not chosen any dishes yet.",
      total: "Total",
      name: "Full name",
      notes: "Notes or allergies (optional)",
      submit: "Send order on WhatsApp",
      confirm: "WhatsApp will open with your order ready: press send. The order is valid once we confirm it.",
      sent: "Almost done: press send on WhatsApp. The order is valid once we confirm it.",
      go: "Go to order",
      clear: "Clear order",
      allergy: "Allergies or intolerances? Ask us about allergens on WhatsApp before ordering and mention them in the notes. Our kitchen cannot guarantee that any dish is 100% gluten-free.",
      notice_title: "New Year's Eve takeaway menu",
      notice_cta: "Order now"
    },
    gruppi: {
      link: "Groups and events",
      title: "Group dining and events in Todi",
      lead: "Birthdays, celebrations, company dinners and travelling groups: we are just outside the centre of Todi, with Umbrian cooking by Chef John Paterson.",
      img: "The dining room at John's Restaurant in Todi, set up for a group cooking class",
      spaces: "Our spaces",
      room: "in the dining room", veranda: "in the veranda", outside: "outside, in the warm season",
      how: "How it works",
      p1: "Send us your date, number of people and occasion. We will reply with availability and discuss the menu with you: our regular menu and holiday menus are a good starting point.",
      p2: "Looking for something different? Your group can cook with Chef John and then sit down to eat what you have made.",
      ask: "Ask for availability on WhatsApp",
      msg: "Hello, I would like to organise a group lunch or dinner.\nDate:\nNumber of people:\nOccasion:",
      menus: "Holiday menus"
    },
    tartufo: {
      title: "Where to eat truffles in Todi",
      lead: "At John's Restaurant truffle takes centre stage: with pasta, with burrata and on steak. These are the truffle dishes on our menu.",
      img: "Ravioli in cream sauce with black truffle, a dish from John's Restaurant in Todi",
      dishes: "Our truffle dishes",
      note: "Dishes and prices from the current menu. Availability may vary with the season.",
      why: "Truffle the way Chef John cooks it",
      p1: "Black Norcia truffle is one of the signature flavours of Umbria. Chef John Paterson, who has been cooking in Umbria since 2000, pairs it with few ingredients: sheep's cheese and pepper with tagliolini, burrata and parmesan with heart-shaped ravioli.",
      p2: "The restaurant is at Via Altobello Chiaravalle 88, just outside the centre of Todi. We are open Tuesday to Sunday, for lunch and dinner, and we speak English.",
      menu: "Full menu"
    },
    contatti: {
      title: "Contacts",
      address: "Address",
      faq: "Frequently asked questions",
      english: "We speak English"
    },
    orari: {
      title: "Opening Hours",
      paragraph: "Closed on Monday",
      days: "Tuesday - Sunday"
    },
    mappe: {
      title: "Maps",
      paragraph: "Click here to find us"
    },
    storia: {
      title: "Our Story",
      paragraph: "I began my culinary journey in 1980 in Cumbria, near the Scottish border. It was the ideal place to start my career, as the local cuisine has a distinct identity. This experience taught me to use wild herbs and spices, a practice I continue to cherish in our local dishes in Umbria. After spending fifteen years working in London, a life-changing opportunity came my way, allowing me to manage a cooking school in Umbria. In 2000, alongside my wonderful wife Elena, I had the chance to run successful restaurants in Todi, including my Antica Osteria de la Valle for eight years and La Cantina del Mercataccio, which we no longer run: today you will find us only at John's Restaurant. Nine years ago, we embarked on the adventure of fulfilling our dream of opening our own restaurant and cooking school to share my knowledge of local dishes and ingredients. I eagerly look forward to welcoming our customers again, and if this is your first visit, we aim to make the experience unforgettable."
    },
    menu: {
      title: "Welcome",
      paragraph: "Please tell your waiter about any allergies or intolerances when you order. The chef will then provide a suitable menu.",
      secondTitle: "Coeliac disease",
      secondParagraph: "Our kitchen cannot guarantee that any dish is 100% gluten-free."
    },
    speciali: {
      title: "Holiday menus in Todi",
      subtitle: "Events and celebrations",
      paragraph: "Here you will find our 31 December 2026 dinner, our Christmas menu and some menus from past celebrations.",
      changes: "Menus from past years are examples: dishes and prices change every time. Ask us for the current menu when you book.",
      gallery: "Posters from past years",
      zoom_hint: "Double-tap or pinch to zoom"
    },
    a11y: {
      close: "Close",
      open_menu: "Open the navigation menu"
    },
    cards: {
      menu: "Menu",
      vini: "Wine List",
      click: "Click Here"
    },
    school: {
      school_title: "Cooking Classes in Todi, Umbria",
      school_para_1: "Discover the flavours of Italy with us! Exclusive cooking lessons with tastings of the dishes prepared alongside our Chef John Paterson.",
      book: "Ask for a date on WhatsApp",
      book_msg: "Hello, I would like information about the cooking classes.\nFormat:\nDate:\nNumber of people:",
      school_para_2: "You can browse our various offers and call us for more details or requests.",
      note_1: "Max 20 People",
      note_2: "Max 2 People",
      note_3: "Min 4 People",
      price: "per person",
      card_title_1: "Cooking Day",
      card_title_2: "Exclusive Cooking Course",
      card_title_3: "Lunch with Friends",
      card_subtitle_1: "For groups of 8 or more",
      card_subtitle_2: "For 1 or 2 people",
      card_subtitle_3: "For a minimum of 4 people",
      card_text_1: "Chef John gives a demonstration first, then everyone cooks together: a welcome aperitif with starters, first course, main course, and dessert, all paired with wine.",
      card_text_2: "Discover the flavours of the region with our cooking lessons guided by Chef John Paterson, who will accompany you in preparing delicious local dishes.",
      card_text_3: "Gather your friends and family for a unique and fun cooking experience! Chef John Paterson will guide you in preparing a complete menu, shared and savoured together. A day to remember!"

    }
  }
};

export const createSiteI18n = () => createI18n({
  locale: 'it',
  fallbackLocale: 'en',
  messages,
})
