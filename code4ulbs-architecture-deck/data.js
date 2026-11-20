DeckData.practicalDiagrams = {
  landscape:{label:'Peisajul Code4ULBS',nodes:[
    ['Google Workspace',42,34,170,58,'ext','Identitate','OAuth / OIDC pentru conturile @ulbsibiu.ro; în fluxurile unde aplicația permite explicit sunt acceptate și conturi @gmail.com.'],
    ['UMS proxy',300,34,160,58,'platform','Date academice','Păstrează credențialele SmartUMS într-un singur loc și expune un API protejat.'],
    ['Schedule',548,34,160,58,'platform','Orar și prezență','Importă surse locale și servește date prin API pentru Connect și Plata cu ora.'],
    ['Aplicații de domeniu',205,180,250,72,'app','Produse independente','ULBS Connect, Gradis, Plata cu ora, Teme licență, Exams, Internships și Site CIE.'],
    ['Baze de date proprii',560,190,190,58,'store','Date per aplicație','PostgreSQL, MySQL sau MongoDB; aplicațiile nu folosesc o bază comună.'],
    ['Sisteme externe',835,110,172,62,'ext','Surse și servicii','Site ULBS, aSc Timetables, e-mail, Expo Push, Crossref și OpenAlex.'],
    ['Backstage',810,242,160,58,'platform','Catalog tehnic','Centralizează catalogul, TechDocs, API-urile și șabloanele pentru dezvoltatori.']
  ],edges:[[127,92,330,180,'identitate'],[380,92,330,180,'date academice'],[628,92,430,180,'orar'],[455,216,560,216,'date proprii'],[455,200,835,145,'integrări'],[750,220,810,271,'']]},
  ums:{label:'Fluxul datelor universitare',nodes:[
    ['SmartUMS',35,118,160,62,'restricted','Sursă instituțională','Profil, statut și structură universitară; acces restricționat.'],
    ['UMS proxy',305,118,180,62,'platform','Adaptor comun','Reînnoiește tokenul amonte și oferă aplicațiilor un API simplificat, protejat cu cheie.'],
    ['ULBS Connect',640,35,165,56,'app','Profil academic','Sincronizează profilul academic afișat în aplicația studentului.'],
    ['Teme licență',640,120,165,56,'app','Statut și structură','Verifică student/profesor și sincronizează facultăți, departamente și specializări.'],
    ['Plata cu ora',640,205,165,56,'app','Verificare','Validează datele necesare fluxului de declarații.']
  ],edges:[[195,149,305,149,'API'],[485,149,640,63,'profil'],[485,149,640,148,'statut'],[485,149,640,233,'verificare']]},
  schedule:{label:'Fluxul orarului și al prezenței',nodes:[
    ['aSc Timetables',28,44,165,58,'ext','Import XML','Sursă externă pentru datele de orar.'],
    ['Stat de funcții',28,194,165,58,'ext','Import Excel','Fișiere externe pentru planificarea cadrelor didactice.'],
    ['Schedule API',292,116,182,66,'platform','Laravel + OpenAPI','Selectează baza corectă după codul facultății și oferă un contract stabil.'],
    ['MySQL ×9',555,224,150,62,'store','Baze pe facultăți','Baze separate cu structură standardizată; accesate doar de Schedule API.'],
    ['ULBS Connect',810,47,170,58,'app','Orar și prezență','Afișează orarul și confirmă/vizualizează prezența prin API.'],
    ['Plata cu ora',810,204,170,58,'app','Orar profesori','Folosește același API pentru fluxul de declarații.']
  ],edges:[[193,73,292,134,'XML'],[193,223,292,164,'Excel'],[474,164,555,255,'date interne'],[474,138,810,76,'API + token'],[474,160,810,233,'API + token']]},
  connect:{label:'ULBS Connect',nodes:[
    ['Aplicație Expo',35,58,178,62,'app','Android, iOS, web','Client React Native pentru știri, evenimente, orar, prezență, hartă și cămine.'],
    ['Panou Filament',35,210,178,58,'app','Administrare','Administratorii gestionează conținutul și notificările.'],
    ['API Laravel',332,130,184,68,'platform','Punct unic de acces','Autentifică, oferă API-ul produsului și orchestrează integrările.'],
    ['PostgreSQL',620,35,156,58,'store','Date, cozi, cache','Datele operaționale proprii ale aplicației ULBS Connect.'],
    ['Schedule API',620,130,156,58,'platform','Orar și prezență','Sursa operațională pentru funcțiile de orar și prezență.'],
    ['UMS proxy',620,225,156,58,'platform','Profil academic','Adaptorul pentru datele universitare.'],
    ['Site ULBS / Expo Push',860,130,166,58,'ext','Conținut și notificări','Știrile/evenimentele sunt preluate de pe site; Expo livrează notificările push.']
  ],edges:[[213,89,332,151,'REST + token'],[213,239,332,178,'administrare'],[516,145,620,63,'date'],[516,164,620,159,'orar'],[516,184,620,254,'profil'],[516,164,860,159,'conținut / push']]}
};

DeckData.appArchitectures = {
  connect:{name:'ULBS Connect',status:'În producție',client:'Expo · Android, iOS, web',backend:'Laravel 11 · Sanctum · Socialite · Filament',data:'PostgreSQL · cozi · cache',integrations:'Schedule · UMS proxy · site ULBS · Expo Push',prod:'https://connect.ulbsibiu.ro',prodHost:'VM dedicat ULBS · runner self-hosted',stage:'https://connect.staging.ulbsibiu.ro/app',stageHost:'staging.ulbsibiu.ro'},
  schedule:{name:'Schedule',status:'În producție',client:'Vue 3 · Vuetify · TypeScript',backend:'Laravel 12 · OpenAPI / Swagger',data:'MySQL ×9 · câte una pe facultate',integrations:'aSc Timetables · Stat de funcții · Connect · Plata cu ora',prod:'https://schedule.ulbsibiu.ro',prodHost:'Coolify · Docker Compose',stage:'https://schedule.staging.ulbsibiu.ro/',stageHost:'Coolify · Docker · staging.ulbsibiu.ro'},
  gradis:{name:'Gradis',status:'În producție',client:'Vue 3 · Vuetify · Pinia',backend:'Spring Boot 4 · OAuth2 · MCP · Quartz',data:'PostgreSQL 16 · Flyway · Envers',integrations:'Crossref · OpenAlex · Web of Science · Scopus · Google Scholar',prod:'https://gradis.ulbsibiu.ro',prodHost:'Server ULBS · systemd + Nginx',stage:'https://gradis.staging.ulbsibiu.ro',stageHost:'Coolify · staging.ulbsibiu.ro'},
  platacuora:{name:'Plata cu ora',status:'În producție',client:'Angular 20 · NgRx',backend:'Express 5 · Passport · Puppeteer',data:'MongoDB 7',integrations:'Schedule · UMS proxy · e-mail · zile libere',prod:'https://platacuora.ulbsibiu.ro',prodHost:'VM dedicat ULBS · backend systemd',stage:'https://plata-cu-ora.staging.ulbsibiu.ro',stageHost:'Coolify · Docker Compose · staging.ulbsibiu.ro'},
  thesis:{name:'Teme licență',status:'În producție',client:'Angular 21 · Material',backend:'Express 5 · Prisma 7 · Puppeteer',data:'PostgreSQL',integrations:'Google · UMS proxy · e-mail',prod:'https://thesis.ulbsibiu.ro',prodHost:'Docker Compose · producție',stage:'https://teme-licenta.staging.ulbsibiu.ro',stageHost:'Coolify · Docker Compose · staging.ulbsibiu.ro'},
  internships:{name:'Internships',status:'În dezvoltare',client:'React · Vite · TypeScript',backend:'Laravel · Sanctum · service layer',data:'PostgreSQL 16',integrations:'Google OAuth',prod:'Nepublicat',prodHost:'—',stage:'https://internships.staging.ulbsibiu.ro',stageHost:'Coolify · Docker Compose · staging.ulbsibiu.ro'},
  exams:{name:'Exams',status:'În staging',client:'React 19 · Vite · Monaco',backend:'FastAPI · SQLAlchemy · Alembic',data:'PostgreSQL 16',integrations:'Google OIDC · OMR independent',prod:'Nepublicat',prodHost:'—',stage:'https://exams.staging.ulbsibiu.ro',stageHost:'Coolify · Docker Compose · staging.ulbsibiu.ro'},
  tursib:{name:'Tursib',status:'În dezvoltare',client:'Încă nedocumentat',backend:'Încă nedocumentat',data:'Încă nedocumentat',integrations:'Încă nedocumentate',prod:'Nepublicat',prodHost:'—',stage:'Nedocumentat în portofoliu',stageHost:'—'},
  sitecie:{name:'Site-ul Departamentului CIE',status:'În producție',client:'React 19 · Vite · Tailwind 4',backend:'Laravel 12 · PHP 8.4',data:'MySQL 8',integrations:'Autentificare locală · bibliotecă media',prod:'https://inginerie.ulbsibiu.ro/dep.cie/',prodHost:'Docker · hosting nedocumentat',stage:'https://dep-cie.staging.ulbsibiu.ro',stageHost:'staging.ulbsibiu.ro'}
};
