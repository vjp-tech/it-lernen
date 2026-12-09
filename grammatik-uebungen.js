// Grammatik üben – eine Einheit pro Übungstag (nach dem Belles-Lettres-Thema)
// Übungsarten:
//   luecke   – Lückensatz eintippen: satz mit ___, hinweis (Grundform), loesung: [erlaubte Antworten]
//   wahl     – Auswahl antippen: satz mit ___, optionen, loesung
//   umformen – Satz umformen: vorlage, loesung (Musterlösung), Selbstbewertung
//   karte    – Karteikarte: q, a, Selbstbewertung
// Jede Übung hat erkl: kurze Erklärung, die nach der Antwort erscheint.

const GRAMMATIK = [
  {
    id: "gr-konjunktiv-1",
    bereich: "Modus",
    titel: "Konjunktiv I",
    folien: ["folien/gr-konjunktiv-1/01.jpg", "folien/gr-konjunktiv-1/02.jpg", "folien/gr-konjunktiv-1/03.jpg"],
    uebungen: [
      { art: "luecke", satz: "Sie sagt, sie ___ keine Zeit.", hinweis: "haben", loesung: ["habe"], erkl: "Stamm hab- + -e. Unterscheidet sich vom Indikativ „hat“." },
      { art: "luecke", satz: "Er behauptet, er ___ krank.", hinweis: "sein", loesung: ["sei"], erkl: "sein: ich sei, er sei – die einzige Form ohne -e." },
      { art: "luecke", satz: "Der Minister erklärt, er ___ nichts davon.", hinweis: "wissen", loesung: ["wisse"], erkl: "Infinitivstamm wiss- + -e. Indikativ: er weiß." },
      { art: "luecke", satz: "Sie sagt, ihr Bruder ___ morgen.", hinweis: "kommen", loesung: ["komme"], erkl: "komm- + -e. Indikativ: er kommt." },
      { art: "luecke", satz: "Die Firma teilt mit, man ___ das Problem bald lösen.", hinweis: "können", loesung: ["könne"], erkl: "Infinitivstamm könn- + -e, ohne Vokalwechsel. Indikativ: er kann." },
      { art: "luecke", satz: "Er sagt, sie ___ ihm das Buch nicht zurück.", hinweis: "geben", loesung: ["gebe"], erkl: "geb- + -e. Kein Vokalwechsel wie im Indikativ „gibt“." },
      { art: "luecke", satz: "Der Zeuge gibt an, er ___ den Täter gesehen.", hinweis: "haben", loesung: ["habe"], erkl: "Vergangenheit: habe + Partizip II." },
      { art: "luecke", satz: "Sie berichtet, sie ___ gestern nach Wien gefahren.", hinweis: "sein", loesung: ["sei"], erkl: "Vergangenheit mit „sein“-Verben: sei + Partizip II." },
      { art: "luecke", satz: "Er kündigt an, er ___ morgen anrufen.", hinweis: "werden", loesung: ["werde"], erkl: "Zukunft: werde + Infinitiv. Indikativ: er wird." },
      { art: "luecke", satz: "Man ___ dreimal täglich eine Tablette.", hinweis: "nehmen", loesung: ["nehme"], erkl: "Aufforderung (Rezept, Anleitung): nehm- + -e." },
      { art: "luecke", satz: "Es ___ die Freiheit!", hinweis: "leben", loesung: ["lebe"], erkl: "Wunsch: Konjunktiv I." },
      { art: "luecke", satz: "Sie sagen, sie ___ keine Zeit.", hinweis: "haben", loesung: ["hätten"], erkl: "K I „haben“ gleicht dem Indikativ → Ersatz durch K II „hätten“." },
      { art: "wahl", satz: "Er sagt, er ___ das Buch gelesen.", optionen: ["habe", "hat", "hätte"], loesung: "habe", erkl: "„habe“ ist eindeutig K I – erste Wahl." },
      { art: "wahl", satz: "Die Kinder sagen, sie ___ müde.", optionen: ["seien", "sind", "wären"], loesung: "seien", erkl: "„seien“ unterscheidet sich vom Indikativ „sind“ – kein Ersatz nötig." },
      { art: "wahl", satz: "Die Nachbarn erzählen, sie ___ einen Hund.", optionen: ["haben", "hätten", "habe"], loesung: "hätten", erkl: "K I „haben“ = Indikativ → K II „hätten“." },
      { art: "wahl", satz: "Sie meint, wir ___ zu spät.", optionen: ["kommen", "kämen", "kommten"], loesung: "kämen", erkl: "K I „kommen“ = Indikativ → K II „kämen“." },
      { art: "wahl", satz: "Er sagt, die Kollegen ___ zu viel.", optionen: ["arbeiten", "arbeiteten", "würden arbeiten"], loesung: "würden arbeiten", erkl: "K I und K II gleichen beide dem Indikativ → würde-Form." },
      { art: "wahl", satz: "Sie fragt, ob er Zeit ___.", optionen: ["habe", "hat", "haben"], loesung: "habe", erkl: "Auch indirekte Fragen stehen im Konjunktiv I." },
      { art: "umformen", vorlage: "Er sagt: „Ich bin müde.“", loesung: "Er sagt, er sei müde.", erkl: "Pronomen anpassen (ich → er), Verb in den K I." },
      { art: "umformen", vorlage: "Sie sagt: „Ich habe den Zug verpasst.“", loesung: "Sie sagt, sie habe den Zug verpasst.", erkl: "Vergangenheit: habe + Partizip II." },
      { art: "umformen", vorlage: "Sie sagen: „Wir kommen morgen.“", loesung: "Sie sagen, sie kämen morgen. (auch: sie würden morgen kommen)", erkl: "„sie kommen“ wäre gleich dem Indikativ → Ersatz." },
      { art: "umformen", vorlage: "Er fragt: „Wann beginnt das Konzert?“", loesung: "Er fragt, wann das Konzert beginne.", erkl: "Indirekte Frage: Fragewort bleibt, Verb ans Ende, K I." },
      { art: "umformen", vorlage: "Der Sprecher erklärt: „Die Regierung wird die Steuern senken.“", loesung: "Der Sprecher erklärt, die Regierung werde die Steuern senken.", erkl: "Zukunft: werde + Infinitiv." },
      { art: "karte", q: "Wie bildet man den Konjunktiv I?", a: "Infinitivstamm + -e, -est, -e, -en, -et, -en. Ohne Umlaut und ohne Vokalwechsel (er gebe, nicht „gibe“)." },
      { art: "karte", q: "Wann ersetzt man den Konjunktiv I – und womit?", a: "Wenn er dem Indikativ gleicht (sie haben). Dann Konjunktiv II (sie hätten), notfalls würde + Infinitiv." },
      { art: "karte", q: "Konjunktiv I von „sein“ in der 3. Person Singular und Plural?", a: "er sei – sie seien." },
      { art: "karte", q: "Wie viele Vergangenheitsformen hat der Konjunktiv I?", a: "Nur eine: habe/sei + Partizip II (er sei gekommen)." },
      { art: "karte", q: "Nenne drei Verwendungen des Konjunktivs I.", a: "Indirekte Rede, Wunsch oder Aufforderung (Es lebe …, Man nehme …), indirekte Fragen." }
    ]
  }
];
