/* =========================================================================
   CONFIG.JS — tot ce poți edita pe site se află aici.
   Salvează fișierul, fă commit + deploy, și modificările apar online.
   ========================================================================= */

window.SITE_CONFIG = {

  /* -----------------------------------------------------------------------
     1. NOI DOI
     Datele sunt scrise ca [an, luna, zi, ora, minut, secunda], cu luna 1-12.
     Ora este cea locală (a dispozitivului care deschide site-ul).
     ----------------------------------------------------------------------- */
  couple: {
    herName: "Irina",
    hisName: "Sebastian",
    nickname: "zgribulit",
    startDate: [2024, 12, 25, 0, 0, 0],        // 25 decembrie 2024, 00:00 — când a început totul
    anniversaryDate: [2026, 12, 25, 0, 0, 0]   // 25 decembrie 2026, 00:00 — aniversarea de 2 ani
  },

  /* -----------------------------------------------------------------------
     2. HERO (prima secțiune)
     ----------------------------------------------------------------------- */
  hero: {
    kicker: "Cozy Christmas · 25.12.2024 — ∞",
    titleTop: "2 ani cu tine,",
    titleAccent: "zgribulit",
    // Poți folosi și HTML simplu, de exemplu <em>„noi”</em>
    subtitle: "Iubirea noastră eternă a început într-o iarnă de Crăciun, iar de atunci fiecare sărbătoare are gust de <em>„noi”</em>. Pentru Irina, zgribulitul meu — Crăciunul nostru cozy abia începe.",
    ctaPrimary: "Citește povestea noastră",
    ctaSecondary: "Piesa noastră"
  },

  /* -----------------------------------------------------------------------
     3. SCRISOAREA DE CRĂCIUN
     Fiecare element din „paragraphs” devine un paragraf al scrisorii.
     ----------------------------------------------------------------------- */
  letter: {
    envelopeLabel: "Pentru Irina",
    envelopeHint: "Apasă să deschizi scrisoarea",
    date: "25 decembrie 2026 · Crăciunul nostru",
    paragraphs: [
      "Iubita mea, zgribulitul meu, nu-mi vine să cred că au trecut deja doi ani. Pe 25 decembrie 2026 sărbătorim doi ani împreună chiar de Crăciun — și parcă tot ce a fost frumos în viața mea a început în iarna aceea, când ai intrat în ea și ai rămas.",
      "Doi ani înseamnă nopți în care am adormit unul lângă altul, dimineți în care ne-am certat degeaba și ne-am împăcat imediat, râsete pe care nu le pot explica nimănui și seri întregi cu luminițe în brad, vin fiert și colinde în surdină. Am descoperit că acasă nu e un loc, ci ești tu.",
      "Mă uit la tine și mă gândesc la cât de norocos sunt. Ești omul care mă face să mă simt văzut, ascultat și iubit exact așa cum sunt. Cu tine, chiar și o seară obișnuită de iarnă devine o amintire pe care vreau să o păstrez la fel de mult ca mirosul de scorțișoară.",
      "Nu știu ce ne rezervă viitorul și nu vreau să știu. Știu doar că orice s-ar întâmpla — bune, grele, frumoase sau neașteptate — eu vreau să le trăiesc pe toate cu tine. Vreau să construim împreună o iubire eternă, una care crește în fiecare an și care nu se termină niciodată.",
      "La mulți ani nouă, iubirea mea! La mulți ani zgribulitului meu! Te iubesc mai mult decât știu să spun, și cu fiecare zi învăț să te iubesc și mai bine. Crăciun fericit, iubirea mea!"
    ],
    signature: "Al tău, pentru totdeauna,",
    signName: "Sebastian"
  },

  /* -----------------------------------------------------------------------
     3b. COLȚUL NOSTRU COZY DE CRĂCIUN
     Fiecare card are: icon, title, text.
     Icon poate fi: "tree", "mug", "star", "gift", "ghost", "snowflake", "heart".
     Poți adăuga sau șterge carduri liber — grila se generează singură.
     ----------------------------------------------------------------------- */
  cozy: {
    subtitle: "Luminițe în brad, vin fiert cu scorțișoară și noi doi sub aceeași plapumă. Astea sunt sărbătorile noastre.",
    items: [
      {
        icon: "tree",
        title: "Bradul nostru",
        text: "Îl împodobim împreună, cu aceleași globuri și aceleași povești spuse de fiecare dată. Tu alegi unde stă steaua, eu mă prefac că mă pricep la beteală."
      },
      {
        icon: "mug",
        title: "Vin fiert și colinde",
        text: "Scorțișoară, portocală și melodia aceea pe care o punem pe repeat până ne rugăm de ea să se oprească. Nu ne rugăm niciodată prea tare."
      },
      {
        icon: "star",
        title: "Serile cu luminile stinse",
        text: "Doar bradul aprins, un pahar și noi doi pe canapea. Acolo încape tot Crăciunul lumii, fără să încapă nimic altceva."
      },
      {
        icon: "ghost",
        title: "Dead by Daylight sub plapumă",
        text: "Haine groase, ciocolată caldă și killer-ul care ne dă slug. Crăciunul nostru e cozy, dar exit gate-ul e sfânt."
      }
    ]
  },

  /* -----------------------------------------------------------------------
     4. CHILDISH GAMBINO — „AWAKEN, MY LOVE!”
     Cum funcționează playerul:
       • Dacă pui o melodie locală în assets/ și scrii calea la „audioSrc”
         (ex: "assets/redbone.mp3"), butonul play o redă direct pe site.
       • Dacă „audioSrc” rămâne gol, butonul play pornește melodia din YouTube
         (are nevoie de internet și de „youtubeId”).
       • Butoanele Spotify / YouTube / Stand Tall trimit mereu către linkurile de mai jos.
     ----------------------------------------------------------------------- */
  song: {
    title: "Redbone",
    artist: "Childish Gambino",
    album: "„Awaken, My Love!”",
    durationLabel: "5:26",
    audioSrc: "",                       // ex: "assets/redbone.mp3" (opțional)
    youtubeId: "Kp7eSUU9oy8",           // Redbone (Official Audio) — folosit de playerul integrat
    youtubeUrl: "https://www.youtube.com/watch?v=Kp7eSUU9oy8",
    spotifyUrl: "https://open.spotify.com/track/3vQ4T78TTMOjQXGfXVKQJo",
    standTallUrl: "https://open.spotify.com/track/0LZguZAhdvKzUC9Qlt67EM",
    playerNote: "Apasă play și lasă vinilul să se învârtă. Melodia pornește din YouTube.",
    playingNote: "Acum se aude „Redbone”. Stay woke...",
    loadingNote: "Se încarcă melodia…",
    quote: "„Stay woke... că te iubesc în fiecare zi la fel de mult, indiferent de timp.”",
    paragraphs: [
      "„Awaken, My Love!” are sunetul relației noastre: soul cald, funk psihedelic și un pic de roz topit. De fiecare dată când începe Redbone, timpul încetinește și e ca și cum am dansa în bucătărie la două dimineața, printre firimituri de cozonac.",
      "Dacă ar fi să aleg o singură piesă care să ne descrie, ar fi asta: visătoare, senzuală, ușor dezechilibrată și imposibil de uitat. Și da: „stay woke” e doar o altă variantă pentru „te iubesc”."
    ],
    tracks: [
      { title: "Redbone", note: "riff-ul care ne sună în cap de fiecare dată când ne privim prea mult" },
      { title: "Stand Tall", note: "pentru zilele în care unul dintre noi are nevoie să fie ridicat" }
    ]
  },

  /* -----------------------------------------------------------------------
     5. CRONOLOGIA NOASTRĂ
     Fiecare card: data (text mic), title, text, ghost (anul mare din fundal),
     și opțional photo: "assets/galerie/poza.jpg" + photoAlt.
     Poți adăuga sau șterge carduri liber — lista se generează singură.
     ----------------------------------------------------------------------- */
  timeline: [
    {
      date: "25 decembrie 2024",
      ghost: "2024",
      title: "Începutul nostru",
      text: "Prima zi din restul vieții noastre. Printre luminile Crăciunului, miros de scorțișoară și emoțiile începutului, am descoperit că acasă poate fi o persoană. De atunci, 25 decembrie nu mai e doar Crăciunul — e ziua noastră.",
      photo: "",
      photoAlt: ""
    },
    {
      date: "25 decembrie 2025",
      ghost: "2025",
      title: "Primul an împreună",
      text: "Un an întreg de „bună dimineața”, de „ai grijă de tine”, de seri lungi cu vin fiert și de dezvoltări la Dead by Daylight. Am învățat cum să râdem, să ne certăm și să ne împăcăm, și am înțeles că iubirea adevărată se construiește în fiecare zi.",
      photo: "",
      photoAlt: ""
    },
    {
      date: "25 decembrie 2026",
      ghost: "2026",
      title: "Aniversarea de 2 ani",
      text: "Azi sărbătorim doi ani chiar de Crăciun. Două ierni, două braduri împodobite, două sute de motive în plus să te iubesc. Îți mulțumesc pentru fiecare zi în care ai ales să fii lângă mine. La mulți ani nouă, iubirea mea!",
      photo: "",
      photoAlt: ""
    },
    {
      date: "∞ · Viitorul",
      ghost: "∞",
      title: "Viitorul – Iubire eternă",
      text: "Urmează nenumărate aniversări, case, călătorii, cafele de dimineață, Crăciunuri cozy și multe alte seri în care ne dăm killer-ul slug. Orice s-ar întâmpla, vreau să le trăiesc pe toate cu tine. Pentru totdeauna e doar începutul.",
      photo: "",
      photoAlt: ""
    }
  ],

  /* -----------------------------------------------------------------------
     6. GALERIA FOTO
     CUM ÎNLOCUIEȘTI POZELE:
       1. Pune pozele tale în folderul „assets/galerie/” (ex: poza-1.jpg).
       2. Schimbă „src” de mai jos în calea pozei: "assets/galerie/poza-1.jpg".
       3. Șterge linia „placeholder: true”.
       4. Scrie ce vrei la „caption” (textul de sub poză) și „alt” (descriere).
     „size” poate fi: "big" (mare, 2x2), "tall" (înaltă), "wide" (lată) sau "normal".
     Pozele sunt decupate automat ca să umple cardul, deci merge orice dimensiune.
     ----------------------------------------------------------------------- */
  gallery: [
    {
      src: "assets/gallery/placeholder-1.svg",
      alt: "Loc pentru prima noastră fotografie de Crăciun",
      caption: "Prima iarnă împreună",
      size: "big",
      placeholder: true
    },
    {
      src: "assets/gallery/placeholder-2.svg",
      alt: "Loc pentru o fotografie cu noi sub luminile de Crăciun",
      caption: "Sub luminile de Crăciun",
      size: "tall",
      placeholder: true
    },
    {
      src: "assets/gallery/placeholder-3.svg",
      alt: "Loc pentru o fotografie cu vin fiert și zâmbete",
      caption: "Vin fiert și zâmbete",
      size: "normal",
      placeholder: true
    },
    {
      src: "assets/gallery/placeholder-4.svg",
      alt: "Loc pentru o fotografie cu noi doi, zgribuliți sub brad",
      caption: "Zgribuliți sub brad",
      size: "normal",
      placeholder: true
    },
    {
      src: "assets/gallery/placeholder-5.svg",
      alt: "Loc pentru o fotografie dintr-o seară cozy de iarnă",
      caption: "Serile noastre cozy",
      size: "wide",
      placeholder: true
    },
    {
      src: "assets/gallery/placeholder-6.svg",
      alt: "Loc pentru fotografia noastră preferată de sărbători",
      caption: "Moșul a venit",
      size: "wide",
      placeholder: true
    }
  ],

  /* -----------------------------------------------------------------------
     7. MOTIVE PENTRU CARE TE IUBESC + GLUMA INTERNĂ
     Adaugă câte mesaje vrei în „items” — apar aleatoriu, fără repetiție
     până nu sunt văzute toate.
     ----------------------------------------------------------------------- */
  reasons: {
    intro: "Lista e lungă și se completează singură, în fiecare zi. Apasă pe card sau pe buton.",
    items: [
      "Zâmbetul tău de dimineață, încă somnoros. Cel cu care îmi începi ziua și care mi-o face mai bună, indiferent ce urmează.",
      "Cum râzi la glumele mele proaste. Chiar și când le-ai mai auzit de o sută de ori.",
      "Că mă asculți cu adevărat. Chiar și când vorbesc prea mult despre lucruri care nu te interesează.",
      "Cum te alinți „zgribulit” și cum îmi spui tu mie la fel. E cuvântul nostru și e doar al nostru.",
      "Căldura ta. Mâinile tale reci, îmbrățișările tale lungi și felul în care lângă tine nu mi-e niciodată frig.",
      "Cum te superi pe mine și apoi mă ierți înainte să apuc să-mi cer iertare. Deși uneori mi-o ceri tu.",
      "Felul în care îți strălucesc ochii când vorbești despre ceva ce iubești.",
      "Că ești cea mai bună coechipieră în Dead by Daylight. Chiar și când ne dă killer-ul slug.",
      "Cum gătești tu, cu ochelarii pe nas, cu muzică în fundal și cu limba între dinți când te concentrezi.",
      "Cum adormi pe umărul meu. Greutatea capului tău, respirația ta, liniștea aceea.",
      "Că mă faci să vreau să fiu un om mai bun. Pentru tine și pentru noi.",
      "Pur și simplu cum ești tu. Irina. Zgribulitul meu. Iubirea mea."
    ],
    dbd: {
      badge: "Dead by Daylight · sub brad",
      text: "„Chiar și când ne dă killer-ul slug, tot cu tine vreau să fug spre exit gate.”",
      small: "Apoi ne întoarcem sub plapumă, bem vin fiert și adormim unul în brațele celuilalt."
    }
  },

  /* -----------------------------------------------------------------------
     8. SUBSOLUL PAGINII
     ----------------------------------------------------------------------- */
  footer: {
    script: "Crăciun fericit, iubirea mea!",
    line: "25.12.2024 — ∞ · Crăciunul nostru cozy",
    note: "Făcut cu ♥ și multe luminițe pentru Irina, zgribulitul meu. Ne vedem la 3 ani."
  }
};
