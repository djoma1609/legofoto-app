/* Auto-Liste für die Suche in der App. Regeln siehe wissen/LIESMICH.md. Ein Auto je Zeile.
   Die App zeichnet aus einem Eintrag selbst eine Seiten- und eine Frontansicht und baut daraus – ohne Foto und ohne fremde Vorlage.
   laenge, breite, hoehe, radstand in Millimetern. bauart = Umriss aus der Tabelle „bauarten“ unten. farbe = übliche Farbe des Vorbilds.
   geprueft:false = Maße aus dem Gedächtnis, nicht nachgeschlagen (ungefähr). Erst nach Vergleich mit einer genannten Quelle auf true setzen und die Quelle eintragen.
   erkannt = Datum, an dem Claude das Auto auf einem Foto des Nutzers erkannt und hier eingetragen hat (sonst weglassen).
   set = Nummer eines Sets aus sets.js, das dieses Auto zeigt (nur als Hinweis, das Set wird nicht nachgebaut). */
window.WISSEN = window.WISSEN || {};

/* Umrisse. dach = Punkte der Oberkante von der Nase (0) zum Heck (1), Höhe als Anteil der Gesamthöhe (1 = Dach).
   guertel = Höhe der Fensterunterkante. saeulen = Stellen ohne Glas. glas = Breite des Aufbaus unten und oben als Anteil der Wagenbreite. */
window.WISSEN.bauarten = {
  limousine:   { name:"Limousine",       dach:[[0,.44],[.03,.52],[.27,.58],[.41,1],[.66,1],[.83,.66],[1,.62]],  guertel:.60, saeulen:[.54],     glas:[.86,.70] },
  kombi:       { name:"Kombi",           dach:[[0,.44],[.03,.52],[.27,.58],[.40,1],[.90,1],[.99,.62],[1,.58]],  guertel:.60, saeulen:[.52,.72], glas:[.86,.72] },
  kleinwagen:  { name:"Kleinwagen",      dach:[[0,.46],[.03,.56],[.22,.62],[.36,1],[.84,1],[.98,.60],[1,.55]],  guertel:.62, saeulen:[.58],     glas:[.86,.72] },
  coupe:       { name:"Coupé",           dach:[[0,.42],[.03,.50],[.30,.56],[.46,1],[.62,1],[.92,.62],[1,.58]],  guertel:.60, saeulen:[.60],     glas:[.84,.64] },
  sportwagen:  { name:"Sportwagen",      dach:[[0,.40],[.04,.50],[.36,.58],[.52,1],[.64,1],[.90,.66],[1,.62]],  guertel:.64, saeulen:[],        glas:[.82,.60] },
  keil:        { name:"Flacher Sportwagen (Keilform)", dach:[[0,.30],[.03,.38],[.30,.56],[.46,1],[.60,1],[.86,.72],[1,.70]], guertel:.64, saeulen:[], glas:[.80,.56] },
  roadster:    { name:"Roadster (offen)", dach:[[0,.44],[.03,.54],[.34,.64],[.44,1],[.47,1],[.50,.68],[.92,.68],[1,.62]], guertel:.68, saeulen:[], glas:[.84,.70] },
  gelaende:    { name:"Geländewagen",    dach:[[0,.52],[.02,.62],[.26,.64],[.33,1],[.97,1],[1,.50]],            guertel:.64, saeulen:[.52,.76], glas:[.92,.84] },
  bus:         { name:"Kleinbus",        dach:[[0,.50],[.02,.60],[.07,1],[.97,1],[1,.50]],                      guertel:.58, saeulen:[.30,.55,.78], glas:[.94,.86] },
  pickup:      { name:"Pickup",          dach:[[0,.50],[.02,.60],[.24,.62],[.33,1],[.56,1],[.60,.64],[.99,.64],[1,.58]], guertel:.64, saeulen:[.45], glas:[.90,.80] },
  kaefer:      { name:"Rundes Auto (Käfer-Form)", dach:[[0,.40],[.04,.52],[.24,.62],[.36,.94],[.46,1],[.60,1],[.76,.86],[.92,.56],[1,.42]], guertel:.62, saeulen:[.52], glas:[.84,.66] }
};

{ const U = "Gedächtnis, Maße ungefähr";
window.WISSEN.autos = [
  // Allgemeine Bauarten – für jedes Auto, das nicht in der Liste steht
  {name:"Limousine (allgemein)",     hersteller:"", bauart:"limousine",  laenge:4600, breite:1800, hoehe:1450, radstand:2750, farbe:"#0055bf", quelle:"typische Maße", geprueft:false},
  {name:"Kombi (allgemein)",         hersteller:"", bauart:"kombi",      laenge:4700, breite:1820, hoehe:1480, radstand:2780, farbe:"#6c6e68", quelle:"typische Maße", geprueft:false},
  {name:"Kleinwagen (allgemein)",    hersteller:"", bauart:"kleinwagen", laenge:3900, breite:1720, hoehe:1480, radstand:2500, farbe:"#c91a09", quelle:"typische Maße", geprueft:false},
  {name:"Coupé (allgemein)",         hersteller:"", bauart:"coupe",      laenge:4500, breite:1820, hoehe:1340, radstand:2650, farbe:"#c91a09", quelle:"typische Maße", geprueft:false},
  {name:"Sportwagen (allgemein)",    hersteller:"", bauart:"sportwagen", laenge:4500, breite:1900, hoehe:1250, radstand:2600, farbe:"#f2cd37", quelle:"typische Maße", geprueft:false},
  {name:"Geländewagen (allgemein)",  hersteller:"", bauart:"gelaende",   laenge:4500, breite:1850, hoehe:1850, radstand:2700, farbe:"#184632", quelle:"typische Maße", geprueft:false},
  {name:"Kleinbus (allgemein)",      hersteller:"", bauart:"bus",        laenge:4900, breite:1900, hoehe:1950, radstand:3000, farbe:"#ffffff", quelle:"typische Maße", geprueft:false},
  {name:"Pickup (allgemein)",        hersteller:"", bauart:"pickup",     laenge:5300, breite:1900, hoehe:1800, radstand:3200, farbe:"#0a3463", quelle:"typische Maße", geprueft:false},
  {name:"Roadster (allgemein)",      hersteller:"", bauart:"roadster",   laenge:4000, breite:1700, hoehe:1250, radstand:2300, farbe:"#c91a09", quelle:"typische Maße", geprueft:false},
  // Bekannte Autos
  {name:"Golf I",            hersteller:"Volkswagen", jahr:1974, bauart:"kleinwagen", laenge:3705, breite:1610, hoehe:1395, radstand:2400, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"Käfer",             hersteller:"Volkswagen", jahr:1938, bauart:"kaefer",     laenge:4070, breite:1540, hoehe:1500, radstand:2400, farbe:"#5a93db", quelle:U, geprueft:false},
  {name:"Bus T1 (Bulli)",    hersteller:"Volkswagen", jahr:1950, bauart:"bus",        laenge:4280, breite:1750, hoehe:1940, radstand:2400, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"Passat Variant",    hersteller:"Volkswagen", jahr:2014, bauart:"kombi",      laenge:4770, breite:1830, hoehe:1480, radstand:2790, farbe:"#6c6e68", quelle:U, geprueft:false},
  {name:"911",               hersteller:"Porsche",    jahr:1964, bauart:"coupe",      laenge:4290, breite:1650, hoehe:1320, radstand:2270, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"500 (Nuova)",       hersteller:"Fiat",       jahr:1957, bauart:"kaefer",     laenge:2970, breite:1320, hoehe:1320, radstand:1840, farbe:"#e4cd9e", quelle:U, geprueft:false},
  {name:"Mini (klassisch)",  hersteller:"Mini",       jahr:1959, bauart:"kleinwagen", laenge:3050, breite:1410, hoehe:1350, radstand:2040, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"Mustang Fastback",  hersteller:"Ford",       jahr:1965, bauart:"coupe",      laenge:4610, breite:1730, hoehe:1300, radstand:2740, farbe:"#0a3463", quelle:U, geprueft:false, set:"77262"},
  {name:"F-150",             hersteller:"Ford",       jahr:2015, bauart:"pickup",     laenge:5890, breite:2030, hoehe:1960, radstand:3680, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"Corvette C3",       hersteller:"Chevrolet",  jahr:1968, bauart:"sportwagen", laenge:4640, breite:1750, hoehe:1220, radstand:2490, farbe:"#c91a09", quelle:U, geprueft:false, set:"76903"},
  {name:"Countach",          hersteller:"Lamborghini", jahr:1974, bauart:"keil",      laenge:4140, breite:1890, hoehe:1070, radstand:2450, farbe:"#ffffff", quelle:U, geprueft:false},
  {name:"F40",               hersteller:"Ferrari",    jahr:1987, bauart:"keil",       laenge:4430, breite:1980, hoehe:1130, radstand:2450, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"G-Klasse",          hersteller:"Mercedes-Benz", jahr:1979, bauart:"gelaende", laenge:4660, breite:1760, hoehe:1950, radstand:2850, farbe:"#05131d", quelle:U, geprueft:false},
  {name:"300 SL",            hersteller:"Mercedes-Benz", jahr:1954, bauart:"coupe",   laenge:4520, breite:1790, hoehe:1300, radstand:2400, farbe:"#a0a5a9", quelle:U, geprueft:false},
  {name:"Defender 90",       hersteller:"Land Rover", jahr:1983, bauart:"gelaende",   laenge:3880, breite:1790, hoehe:1970, radstand:2360, farbe:"#184632", quelle:U, geprueft:false},
  {name:"Wrangler",          hersteller:"Jeep",       jahr:1986, bauart:"gelaende",   laenge:4220, breite:1870, hoehe:1840, radstand:2420, farbe:"#f2cd37", quelle:U, geprueft:false},
  {name:"Model 3",           hersteller:"Tesla",      jahr:2017, bauart:"limousine",  laenge:4690, breite:1850, hoehe:1440, radstand:2880, farbe:"#ffffff", quelle:U, geprueft:false},
  {name:"Cybertruck",        hersteller:"Tesla",      jahr:2023, bauart:"pickup",     laenge:5680, breite:2030, hoehe:1790, radstand:3630, farbe:"#a0a5a9", quelle:U, geprueft:false},
  {name:"3er (E30)",         hersteller:"BMW",        jahr:1982, bauart:"limousine",  laenge:4320, breite:1650, hoehe:1380, radstand:2570, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"TT",                hersteller:"Audi",       jahr:1998, bauart:"coupe",      laenge:4040, breite:1760, hoehe:1350, radstand:2420, farbe:"#a0a5a9", quelle:U, geprueft:false},
  {name:"quattro",           hersteller:"Audi",       jahr:1980, bauart:"coupe",      laenge:4400, breite:1720, hoehe:1340, radstand:2520, farbe:"#ffffff", quelle:U, geprueft:false, set:"76897"},
  {name:"Supra (A80)",       hersteller:"Toyota",     jahr:1993, bauart:"coupe",      laenge:4520, breite:1810, hoehe:1270, radstand:2550, farbe:"#fe8a18", quelle:U, geprueft:false},
  {name:"GT-R (R35)",        hersteller:"Nissan",     jahr:2007, bauart:"coupe",      laenge:4710, breite:1900, hoehe:1370, radstand:2780, farbe:"#6c6e68", quelle:U, geprueft:false},
  {name:"DMC-12",            hersteller:"DeLorean",   jahr:1981, bauart:"keil",       laenge:4270, breite:1990, hoehe:1140, radstand:2410, farbe:"#a0a5a9", quelle:U, geprueft:false},
  {name:"Fortwo",            hersteller:"Smart",      jahr:1998, bauart:"kleinwagen", laenge:2500, breite:1510, hoehe:1550, radstand:1810, farbe:"#f2cd37", quelle:U, geprueft:false},
  {name:"2CV (Ente)",        hersteller:"Citroën",    jahr:1948, bauart:"kaefer",     laenge:3830, breite:1480, hoehe:1600, radstand:2400, farbe:"#a0a5a9", quelle:U, geprueft:false},
  {name:"4 (R4)",            hersteller:"Renault",    jahr:1961, bauart:"kombi",      laenge:3660, breite:1490, hoehe:1550, radstand:2400, farbe:"#5a93db", quelle:U, geprueft:false},
  {name:"601",               hersteller:"Trabant",    jahr:1964, bauart:"limousine",  laenge:3560, breite:1500, hoehe:1440, radstand:2020, farbe:"#e4cd9e", quelle:U, geprueft:false},
  {name:"MX-5 (NA)",         hersteller:"Mazda",      jahr:1989, bauart:"roadster",   laenge:3970, breite:1680, hoehe:1230, radstand:2270, farbe:"#c91a09", quelle:U, geprueft:false},
  {name:"Chiron",            hersteller:"Bugatti",    jahr:2016, bauart:"keil",       laenge:4540, breite:2040, hoehe:1210, radstand:2710, farbe:"#0055bf", quelle:U, geprueft:false}
]; }
