/* Farben. Regeln siehe wissen/LIESMICH.md.
   WICHTIG: Reihenfolge nie ändern und nichts löschen – die App merkt sich Farben über ihre Position. Neue Farben nur ans Ende, mit app:false.
   bl = BrickLink-Farbnummer (für die Bestellliste). ldraw = Farbnummer in digitalen LDraw-Modellen.
   app:true = die App darf diese Farbe beim Bauen wählen. Eine neue Farbe mit app:true verändert sofort jedes Modell.
   Herkunft: ldraw, ldrawName und ldrawRgb sind am 22.12.2026 mit der amtlichen LDraw-Farbliste (LDConfig.ldr, Ausgabe 2026-12-14) abgeglichen – alle 24 Nummern gibt es dort.
   rgb ist der Farbwert, mit dem die App Fotofarben zuordnet. Er stammt aus dem Gedächtnis und weicht teils deutlich vom LDraw-Wert ab (am stärksten Sandgrün, Azurblau, Hellorange).
   Er wurde bewusst nicht ersetzt, weil sich sonst jedes Modell ändert. bl (BrickLink-Nummern) ist weiter ungeprüft. */
window.WISSEN = window.WISSEN || {};
window.WISSEN.farben = [
  {bl:1,   ldraw:15,  de:"Weiß",          rgb:[244,244,244], app:true, ldrawName:"White", ldrawRgb:[244,244,244]},
  {bl:11,  ldraw:0,   de:"Schwarz",       rgb:[33,33,33], app:true, ldrawName:"Black", ldrawRgb:[27,42,52]},
  {bl:5,   ldraw:4,   de:"Rot",           rgb:[201,26,9], app:true, ldrawName:"Red", ldrawRgb:[180,0,0]},
  {bl:7,   ldraw:1,   de:"Blau",          rgb:[0,85,191], app:true, ldrawName:"Blue", ldrawRgb:[30,90,168]},
  {bl:3,   ldraw:14,  de:"Gelb",          rgb:[242,205,55], app:true, ldrawName:"Yellow", ldrawRgb:[250,200,10]},
  {bl:6,   ldraw:2,   de:"Grün",          rgb:[35,120,65], app:true, ldrawName:"Green", ldrawRgb:[0,133,43]},
  {bl:86,  ldraw:71,  de:"Hellgrau",      rgb:[160,165,169], app:true, ldrawName:"Light_Bluish_Grey", ldrawRgb:[150,150,150]},
  {bl:85,  ldraw:72,  de:"Dunkelgrau",    rgb:[108,110,104], app:true, ldrawName:"Dark_Bluish_Grey", ldrawRgb:[100,100,100]},
  {bl:2,   ldraw:19,  de:"Beige",         rgb:[228,205,158], app:true, ldrawName:"Tan", ldrawRgb:[215,186,140]},
  {bl:4,   ldraw:25,  de:"Orange",        rgb:[254,138,24], app:true, ldrawName:"Orange", ldrawRgb:[214,121,35]},
  {bl:88,  ldraw:70,  de:"Rotbraun",      rgb:[88,42,18], app:true, ldrawName:"Reddish_Brown", ldrawRgb:[95,49,9]},
  {bl:63,  ldraw:272, de:"Dunkelblau",    rgb:[10,52,99], app:true, ldrawName:"Dark_Blue", ldrawRgb:[25,50,90]},
  {bl:59,  ldraw:320, de:"Dunkelrot",     rgb:[114,14,15], app:true, ldrawName:"Dark_Red", ldrawRgb:[114,0,18]},
  {bl:80,  ldraw:288, de:"Dunkelgrün",    rgb:[24,70,50], app:true, ldrawName:"Dark_Green", ldrawRgb:[0,69,26]},
  {bl:34,  ldraw:27,  de:"Limette",       rgb:[187,233,11], app:true, ldrawName:"Lime", ldrawRgb:[165,202,24]},
  {bl:156, ldraw:322, de:"Azurblau",      rgb:[54,174,191], app:true, ldrawName:"Medium_Azure", ldrawRgb:[104,195,226]},
  {bl:69,  ldraw:28,  de:"Dunkelbeige",   rgb:[149,138,115], app:true, ldrawName:"Dark_Tan", ldrawRgb:[137,125,98]},
  {bl:110, ldraw:191, de:"Hellorange",    rgb:[248,187,61], app:true, ldrawName:"Bright_Light_Orange", ldrawRgb:[252,172,0]},
  {bl:42,  ldraw:73,  de:"Mittelblau",    rgb:[90,147,219], app:true, ldrawName:"Medium_Blue", ldrawRgb:[115,150,200]},
  {bl:48,  ldraw:378, de:"Sandgrün",      rgb:[160,188,172], app:true, ldrawName:"Sand_Green", ldrawRgb:[112,142,124]},
  {bl:68,  ldraw:484, de:"Dunkelorange",  rgb:[169,85,0], app:true, ldrawName:"Dark_Orange", ldrawRgb:[145,80,28]},
  {bl:104, ldraw:29,  de:"Rosa",          rgb:[228,173,200], app:true, ldrawName:"Bright_Pink", ldrawRgb:[255,158,205]},
  {bl:89,  ldraw:85,  de:"Dunkelviolett", rgb:[63,54,145], app:true, ldrawName:"Medium_Lilac", ldrawRgb:[68,26,145]},
  {bl:13,  ldraw:40,  de:"Transparent-Schwarz", rgb:[70,62,58], trans:true, app:true, ldrawName:"Trans_Brown", ldrawRgb:[99,95,82]},
];
