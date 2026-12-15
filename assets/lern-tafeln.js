const LernTafeln = (() => {
  const tafeln = {
    nomen: {
      title: 'Nomen', label: 'Merktafel', chapter: 'wortarten',
      lead: 'Nomen heißen auch <strong>Namenwörter</strong> oder <strong>Hauptwörter</strong>. Sie bezeichnen zum Beispiel Menschen, Tiere, Dinge, Gefühle, Gedanken und Orte. Auch Eigennamen wie Berlin gehören dazu.',
      body: `
        <div class="lern-tafel-grid">
          <section aria-labelledby="lern-tafel-proben">
            <h3 id="lern-tafel-proben">Woran erkennst du Nomen?</h3>
            <dl class="lern-tafel-rows">
              <div><dt>Artikelprobe</dt><dd>Passt ein Artikel davor? <strong>der Hund</strong>, <strong>die Schule</strong>, <strong>das Buch</strong>.</dd></div>
              <div><dt>Pluralprobe</dt><dd>Kannst du eine Mehrzahl bilden? <strong>der Hund – die Hunde</strong>. Nicht jedes Nomen hat einen Plural.</dd></div>
              <div><dt>Großschreibung</dt><dd>Nomen schreibt man groß: <strong>Hund</strong>, <strong>Schule</strong>, <strong>Freude</strong>, <strong>Berlin</strong>.</dd></div>
            </dl>
          </section>
          <section aria-labelledby="lern-tafel-grammatik">
            <h3 id="lern-tafel-grammatik">Was kannst du bestimmen?</h3>
            <table class="lern-tafel-table">
              <caption>Kasus (Fall)</caption>
              <thead><tr><th scope="col">Kasus</th><th scope="col">Frage</th></tr></thead>
              <tbody>
                <tr><th scope="row">Nominativ</th><td>Wer oder was?</td></tr>
                <tr><th scope="row">Genitiv</th><td>Wessen?</td></tr>
                <tr><th scope="row">Dativ</th><td>Wem?</td></tr>
                <tr><th scope="row">Akkusativ</th><td>Wen oder was?</td></tr>
              </tbody>
            </table>
            <dl class="lern-tafel-rows lern-tafel-compact">
              <div><dt>Genus (grammatisches Geschlecht)</dt><dd>maskulin, feminin, neutrum</dd></div>
              <div><dt>Numerus (Zahl)</dt><dd>Singular (Einzahl), Plural (Mehrzahl)</dd></div>
            </dl>
          </section>
        </div>`,
      takeaway: 'Nomen schreibt man groß.'
    },
    subjekt: {
      title: 'Subjekt', label: 'Schritt für Schritt', chapter: 'satzglieder',
      lead: 'Das Subjekt ist ein Satzglied. Es sagt, <strong>wer oder was</strong> etwas tut, ist oder erlebt.',
      body: `
        <div class="lern-tafel-grid">
          <section aria-labelledby="lern-tafel-schritte">
            <h3 id="lern-tafel-schritte">So findest du das Subjekt</h3>
            <ol class="lern-tafel-steps">
              <li><strong>Frage:</strong> Wer oder was bellt?</li>
              <li><strong>Antworte:</strong> Der Hund. Das ist das Subjekt. Wenn das Subjekt ein Nomen, eine Nomengruppe oder ein Pronomen ist, steht es im Nominativ.</li>
              <li><strong>Prüfe:</strong> Subjekt und Prädikat passen in Person und Numerus zusammen: <em>Das Kind spielt.</em> – <em>Die Kinder spielen.</em></li>
            </ol>
          </section>
          <section aria-labelledby="lern-tafel-satzbeispiele">
            <h3 id="lern-tafel-satzbeispiele">Satzbeispiele</h3>
            <p class="lern-tafel-legend"><strong>Fett</strong> = Subjekt · <span class="lern-tafel-underline">Unterstrichen</span> = Prädikat (Satzkern)</p>
            <ul class="lern-tafel-examples">
              <li><strong>Der Hund</strong> <span class="lern-tafel-underline">bellt</span>.</li>
              <li><strong>Die Klasse</strong> <span class="lern-tafel-underline">schreibt</span> einen Test.</li>
              <li><strong>Die Kinder</strong> <span class="lern-tafel-underline">spielen</span>.</li>
            </ul>
            <p class="lern-tafel-note"><strong>Achtung:</strong> Das erste Satzglied ist nicht automatisch das Subjekt. <em>Nach der Schule fährt Lina nach Hause.</em> Das Subjekt ist <strong>Lina</strong>.</p>
          </section>
        </div>`,
      takeaway: 'Mit der Frage „Wer oder was?“ findest du das Subjekt.'
    },
    'aktiv-passiv': {
      title: 'Aktiv und Passiv', label: 'Gegenüberstellung', chapter: 'verben',
      lead: 'Im <strong>Aktiv</strong> steht im Vordergrund, wer handelt. Im <strong>Passiv</strong> steht der Vorgang oder der Zustand im Vordergrund.',
      body: `
        <div class="lern-tafel-grid lern-tafel-contrast">
          <section aria-labelledby="lern-tafel-aktiv">
            <h3 id="lern-tafel-aktiv">Aktiv</h3>
            <p class="lern-tafel-question">Wer handelt?</p>
            <p>Der Hausmeister <strong>schließt</strong> die Tür.</p>
            <p>Der Schüler <strong>öffnet</strong> die Tür.</p>
          </section>
          <section aria-labelledby="lern-tafel-passiv">
            <h3 id="lern-tafel-passiv">Passiv</h3>
            <dl class="lern-tafel-rows">
              <div><dt>Vorgangspassiv: Was geschieht?</dt><dd>Es beschreibt einen Vorgang.<br>Die Tür <strong>wird geschlossen</strong>. Die Tür <strong>wird geöffnet</strong>.<br>Bildung: <strong>werden + Partizip II</strong>.</dd></div>
              <div><dt>Zustandspassiv: Wie ist der Zustand?</dt><dd>Es beschreibt einen Zustand, oft das Ergebnis eines Vorgangs.<br>Die Tür <strong>ist geschlossen</strong>. Die Tür <strong>ist geöffnet</strong>.<br>Bildung: <strong>sein + Partizip II</strong>.</dd></div>
            </dl>
          </section>
        </div>
        <section class="lern-tafel-note" aria-labelledby="lern-tafel-umformen">
          <h3 id="lern-tafel-umformen">So bildest du das Vorgangspassiv</h3>
          <p>Der Schüler liest <strong>den Text</strong>. → <strong>Der Text</strong> wird gelesen.</p>
          <ol class="lern-tafel-steps">
            <li>Mach das Akkusativobjekt zum Subjekt: <em>den Text</em> → <em>der Text</em>.</li>
            <li>Setze die passende Form von <em>werden</em> ein: <em>der Text wird</em>.</li>
            <li>Ergänze das Partizip II: <em>Der Text wird gelesen.</em></li>
          </ol>
          <p>Wer handelt, kannst du mit „von“ ergänzen. Ein Mittel oder eine Ursache kannst du mit „durch“ nennen.</p>
        </section>`,
      takeaway: 'Aktiv: Wer handelt? Vorgangspassiv: Was geschieht? Zustandspassiv: Wie ist der Zustand?'
    },
    kasus: {
      title: 'Kasus – Die vier Fälle', label: 'Merktafel', chapter: 'nomen',
      lead: 'Der <strong>Kasus</strong> ist der grammatische Fall eines Nomens oder einer Nomengruppe. Mit der Frageprobe kannst du den Fall oft bestimmen.',
      body: `
        <section aria-labelledby="lern-tafel-kasus-vergleich">
          <h3 id="lern-tafel-kasus-vergleich">Fälle, Fragen und Beispiele</h3>
          <table class="lern-tafel-table">
            <thead><tr><th scope="col">Fall und Form</th><th scope="col">Frage</th><th scope="col">Beispiel</th></tr></thead>
            <tbody>
              <tr><th scope="row">Nominativ<br><em>der Hund</em></th><td>Wer oder was?</td><td><strong>Der Schüler</strong> liest.</td></tr>
              <tr><th scope="row">Genitiv<br><em>des Hundes</em></th><td>Wessen?</td><td>das Heft <strong>des Schülers</strong></td></tr>
              <tr><th scope="row">Dativ<br><em>dem Hund</em></th><td>Wem?</td><td>Ich helfe <strong>dem Schüler</strong>.</td></tr>
              <tr><th scope="row">Akkusativ<br><em>den Hund</em></th><td>Wen oder was?</td><td>Ich sehe <strong>den Schüler</strong>.</td></tr>
            </tbody>
          </table>
        </section>
        <section class="lern-tafel-note" aria-labelledby="lern-tafel-kasus-hinweise">
          <h3 id="lern-tafel-kasus-hinweise">Das hilft beim Bestimmen</h3>
          <p>Vergleiche die Formen: Der Artikel ändert sich, manchmal auch das Nomen: <em>der Hund</em> → <em>des Hundes</em>.</p>
          <p>Wenn das Subjekt eine Nomengruppe oder ein Pronomen ist, steht es im Nominativ. Der Genitiv kann Besitz oder Zugehörigkeit ausdrücken.</p>
        </section>`,
      takeaway: 'Achte bei der Fallbestimmung auf die Frage und auf die Form der Nomengruppe.'
    },
    praedikat: {
      title: 'Prädikat', label: 'Schritt für Schritt', chapter: 'satzglieder',
      lead: 'Das <strong>Prädikat</strong> ist der Verbteil des Satzes. Es kann aus einem oder mehreren Teilen bestehen.',
      body: `
        <div class="lern-tafel-grid">
          <section aria-labelledby="lern-tafel-praedikat-schritte">
            <h3 id="lern-tafel-praedikat-schritte">So findest du das Prädikat</h3>
            <ol class="lern-tafel-steps">
              <li><strong>Orientiere dich:</strong> Was geschieht? Was tut jemand?</li>
              <li><strong>Suche die konjugierte Verbform:</strong> Im Aussagesatz steht sie in der Regel nach dem ersten Satzglied, nicht unbedingt als zweites Wort.</li>
              <li><strong>Suche weitere Verbteile:</strong> Gehört zum Beispiel ein Partizip oder der abgetrennte Teil eines Verbs dazu? Markiere alle Teile.</li>
            </ol>
          </section>
          <section aria-labelledby="lern-tafel-praedikat-beispiele">
            <h3 id="lern-tafel-praedikat-beispiele">Satzbeispiele</h3>
            <p class="lern-tafel-legend"><strong>Fett</strong> = Teile des Prädikats</p>
            <ul class="lern-tafel-examples">
              <li>Der Hund <strong>bellt</strong> laut.<br>Prädikat: <strong>bellt</strong></li>
              <li>Mia <strong>hat</strong> den Text <strong>geschrieben</strong>.<br>Prädikat: <strong>hat geschrieben</strong></li>
              <li>Tom <strong>steht</strong> jeden Morgen früh <strong>auf</strong>.<br>Prädikat: <strong>steht auf</strong></li>
            </ul>
          </section>
        </div>`,
      takeaway: 'Bei einem mehrteiligen Prädikat gehören alle Verbteile dazu. Nur „hat“ oder nur „geschrieben“ reicht nicht.'
    },
    objekte: {
      title: 'Objekte', label: 'Merktafel', chapter: 'satzglieder',
      lead: '<strong>Objekte</strong> ergänzen das Prädikat. Das Verb bestimmt oft, welches Objekt passt.',
      body: `
        <section aria-labelledby="lern-tafel-objektarten">
          <h3 id="lern-tafel-objektarten">Vier Objektarten im Vergleich</h3>
          <dl class="lern-tafel-rows">
            <div><dt>Akkusativobjekt</dt><dd>Wen oder was? – Mia liest <strong>ein Buch</strong>.</dd></div>
            <div><dt>Dativobjekt</dt><dd>Wem? – Tom hilft <strong>seinem Bruder</strong>.</dd></div>
            <div><dt>Genitivobjekt</dt><dd>Wessen? – Der Plan bedarf <strong>einer Erklärung</strong>.</dd></div>
            <div><dt>Präpositionalobjekt</dt><dd>Worauf? Woran? Womit? – Wir denken <strong>an den Ausflug</strong>.</dd></div>
          </dl>
        </section>
        <section class="lern-tafel-note" aria-labelledby="lern-tafel-zwei-objekte">
          <h3 id="lern-tafel-zwei-objekte">Zwei Objekte in einem Satz</h3>
          <p>Lina schenkt <strong>ihrer Freundin</strong> <strong>ein Bild</strong>.</p>
          <p>Wem schenkt Lina ein Bild? – <strong>ihrer Freundin</strong> (Dativobjekt).<br>Was schenkt Lina ihrer Freundin? – <strong>ein Bild</strong> (Akkusativobjekt).</p>
        </section>
        <section class="lern-tafel-note" aria-labelledby="lern-tafel-objekt-oder-ort">
          <h3 id="lern-tafel-objekt-oder-ort">Präpositionalobjekt oder Ortsangabe?</h3>
          <p>Ich warte <strong>auf den Bus</strong>. – Worauf warte ich? <em>Präpositionalobjekt: warten auf.</em></p>
          <p>Ich warte <strong>an der Haltestelle</strong>. – Wo warte ich? <em>Adverbiale Bestimmung des Ortes.</em></p>
        </section>`,
      takeaway: 'Objekte ergänzen das Prädikat. Du findest sie mit den passenden Fragen.'
    }
  };

  // Wortgetreue Satzvorlage der freigegebenen Wortarten-Merktafeln.
  const partnerLogo = `<a class="lt-partner" href="https://www.digitale-lernumgebung.de/" target="_blank" rel="noopener noreferrer" aria-label="DiLer – Digitale Lernumgebung öffnen"><img src="assets/diler-logo.png" alt="DiLer – Digitale Lernumgebung" width="96" height="34"></a>`;

  const editorialHeader = (title, definition, prefix = 'Wortart: ') => `
      <header class="lt-masthead">
        <div class="lt-identity"><p class="lt-kicker">Merktafel</p><div class="lt-logos"><a class="lt-school" href="https://asw-wutoeschingen.de" target="_blank" rel="noopener noreferrer" aria-label="Website der Alemannenschule Wutöschingen öffnen"><img src="assets/asw-logo.png" alt="Alemannenschule Wutöschingen" width="53" height="53"></a>${partnerLogo}</div></div></div>
        <h2 class="lt-sheet-title" id="lern-tafel-title" tabindex="-1">${prefix}${title}</h2>
        <p class="lt-definition">${title} = <strong>${definition}</strong></p>
      </header>`;

  const editorialHeaderFree = (title, sentence) => `
      <header class="lt-masthead">
        <div class="lt-identity"><p class="lt-kicker">Merktafel</p><div class="lt-logos"><a class="lt-school" href="https://asw-wutoeschingen.de" target="_blank" rel="noopener noreferrer" aria-label="Website der Alemannenschule Wutöschingen öffnen"><img src="assets/asw-logo.png" alt="Alemannenschule Wutöschingen" width="53" height="53"></a>${partnerLogo}</div></div>
        <h2 class="lt-sheet-title" id="lern-tafel-title" tabindex="-1">${title}</h2>
        <p class="lt-definition">${sentence}</p>
      </header>`;

  const editorial = {
    verben: `
      <header class="lt-masthead">
        <div class="lt-identity"><p class="lt-kicker">Merktafel</p><div class="lt-logos"><a class="lt-school" href="https://asw-wutoeschingen.de" target="_blank" rel="noopener noreferrer" aria-label="Website der Alemannenschule Wutöschingen öffnen"><img src="assets/asw-logo.png" alt="Alemannenschule Wutöschingen" width="53" height="53"></a>${partnerLogo}</div></div>
        <h2 class="lt-sheet-title" id="lern-tafel-title" tabindex="-1">Wortart: Verben</h2>
        <p class="lt-definition">Verben = <strong>Tätigkeitswörter / Zeitwörter</strong></p>
      </header>
      <section class="lt-hero" aria-labelledby="lern-tafel-konjugation">
        <h3 id="lern-tafel-konjugation">Konjugation</h3>
        <table>
          <caption class="lt-axis"><span>Person <span>Beispiel: gehen</span></span></caption>
          <thead>
            <tr class="lt-person"><th scope="col">ich</th><th scope="col">du</th><th scope="col">er/sie/es</th></tr>
          </thead>
          <tbody><tr class="lt-forms"><td>geh<strong class="lt-ending">e</strong></td><td>geh<strong class="lt-ending">st</strong></td><td>geh<strong class="lt-ending">t</strong></td></tr></tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-zeigen"><h3 id="lern-tafel-zeigen">zeigen …</h3><ul class="lt-entry-list"><li>Handlungen</li><li>Vorgänge</li><li>Zustände</li></ul></section>
        <section aria-labelledby="lern-tafel-beispiele"><h3 id="lern-tafel-beispiele">Beispiele</h3><ul class="lt-entry-list"><li>laufen</li><li>schreiben</li><li>schlafen</li><li>sein</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-arten">
          <h3 id="lern-tafel-arten">Arten</h3>
          <table class="lt-types" aria-labelledby="lern-tafel-arten">
            <thead><tr><th scope="col" colspan="2">Beispiele für Arten</th></tr></thead>
            <tbody>
              <tr><th scope="row">Vollverben</th><td><strong>Vollverb:</strong> lesen</td></tr>
              <tr><th scope="row">Hilfsverben</th><td><strong>Hilfsverb:</strong> haben / sein / werden</td></tr>
              <tr><th scope="row">Modalverben</th><td><strong>Modalverb:</strong> können / müssen / dürfen</td></tr>
            </tbody>
          </table>
        </section>
        <section aria-labelledby="lern-tafel-formen"><h3 id="lern-tafel-formen">Formen</h3><ul class="lt-variants"><li>finite Verbform</li><li>infinite Verbform</li><li>Infinitiv</li><li>Partizip II</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-merksatz"><h3 id="lern-tafel-merksatz">Merksatz:</h3><p>Ohne Verb gibt es meist keinen vollständigen Satz.</p></aside>`,
    adjektive: `
      <header class="lt-masthead">
        <div class="lt-identity"><p class="lt-kicker">Merktafel</p><div class="lt-logos"><a class="lt-school" href="https://asw-wutoeschingen.de" target="_blank" rel="noopener noreferrer" aria-label="Website der Alemannenschule Wutöschingen öffnen"><img src="assets/asw-logo.png" alt="Alemannenschule Wutöschingen" width="53" height="53"></a>${partnerLogo}</div></div>
        <h2 class="lt-sheet-title" id="lern-tafel-title" tabindex="-1">Wortart: Adjektive</h2>
        <p class="lt-definition">Adjektive = <strong>Eigenschaftswörter</strong></p>
      </header>
      <section class="lt-hero" aria-labelledby="lern-tafel-steigerung">
        <h3 id="lern-tafel-steigerung">Steigerung</h3>
        <table class="lt-degrees" aria-labelledby="lern-tafel-steigerung">
          <colgroup><col><col><col></colgroup>
          <thead><tr class="lt-person"><th scope="col">Positiv</th><th scope="col">Komparativ</th><th scope="col">Superlativ</th></tr></thead>
          <tbody><tr class="lt-forms"><td>schön<span class="lt-dash"> –</span></td><td>schön<strong class="lt-ending">er</strong><span class="lt-dash"> –</span></td><td>am schön<strong class="lt-ending">sten</strong></td></tr></tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-beschreiben"><h3 id="lern-tafel-beschreiben">beschreiben …</h3><ul class="lt-entry-list"><li>Eigenschaften</li><li>Merkmale</li><li>Zustände</li></ul></section>
        <section aria-labelledby="lern-tafel-adjektiv-beispiele"><h3 id="lern-tafel-adjektiv-beispiele">Beispiele</h3><ul class="lt-entry-list"><li>freundlich</li><li>laut</li><li>spannend</li><li>schwierig</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-gebrauch">
          <table class="lt-types lt-usage" aria-labelledby="lern-tafel-gebrauch">
            <thead><tr><th scope="col"><h3 id="lern-tafel-gebrauch">Gebrauch im Satz</h3></th><th scope="col">Beispiele im Satz</th></tr></thead>
            <tbody>
              <tr><th scope="row">attributiv</th><td>der <strong class="lt-ending">schnelle</strong> Hund</td></tr>
              <tr><th scope="row">prädikativ</th><td>Der Hund ist <strong class="lt-ending">schnell</strong>.</td></tr>
              <tr><th scope="row">adverbial</th><td>Er rennt <strong class="lt-ending">schnell</strong>.</td></tr>
            </tbody>
          </table>
        </section>
        <section aria-labelledby="lern-tafel-adjektiv-erkennen"><h3 id="lern-tafel-adjektiv-erkennen">Erkennungszeichen</h3><ul class="lt-variants"><li>fragt oft: Wie ist etwas?</li><li>steht oft vor Nomen</li><li>oft steigerbar</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-adjektiv-merksatz"><h3 id="lern-tafel-adjektiv-merksatz">Merksatz:</h3><p>Adjektive beschreiben Nomen genauer.</p></aside>`,
    pronomen: `
      <header class="lt-masthead">
        <div class="lt-identity"><p class="lt-kicker">Merktafel</p><div class="lt-logos"><a class="lt-school" href="https://asw-wutoeschingen.de" target="_blank" rel="noopener noreferrer" aria-label="Website der Alemannenschule Wutöschingen öffnen"><img src="assets/asw-logo.png" alt="Alemannenschule Wutöschingen" width="53" height="53"></a>${partnerLogo}</div></div>
        <h2 class="lt-sheet-title" id="lern-tafel-title" tabindex="-1">Wortart: Pronomen</h2>
        <p class="lt-definition">Pronomen = <strong>Fürwörter</strong></p>
      </header>
      <section class="lt-hero" aria-labelledby="lern-tafel-pronomen-arten">
        <h3 id="lern-tafel-pronomen-arten">Wichtige Arten</h3>
        <table class="lt-types lt-pronoun-types" aria-labelledby="lern-tafel-pronomen-arten">
          <colgroup><col><col></colgroup>
          <thead class="lt-sr-only"><tr><th scope="col">Pronomenart</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">Personalpronomen</th><td><strong class="lt-ending">ich / du / er</strong></td></tr>
            <tr><th scope="row">Possessivpronomen</th><td><strong class="lt-ending">mein</strong> Heft</td></tr>
            <tr><th scope="row">Reflexivpronomen</th><td>er freut <strong class="lt-ending">sich</strong></td></tr>
            <tr><th scope="row">Demonstrativ<wbr>pronomen</th><td><strong class="lt-ending">dieses</strong> Buch</td></tr>
            <tr><th scope="row">Interrogativ<wbr>pronomen</th><td><strong class="lt-ending">Wer</strong> kommt?</td></tr>
            <tr><th scope="row">Indefinitivpronomen</th><td><strong class="lt-ending">niemand</strong></td></tr>
            <tr><th scope="row">Relativpronomen</th><td>das Buch, <strong class="lt-ending">das</strong> …</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-funktion"><h3 id="lern-tafel-funktion">Funktion</h3><ul class="lt-variants"><li>ersetzen Nomen</li><li>begleiten Nomen</li><li>vermeiden Wiederholungen</li></ul></section>
        <section aria-labelledby="lern-tafel-pronomen-beispiele"><h3 id="lern-tafel-pronomen-beispiele">Beispiele</h3><ul class="lt-entry-list"><li>ich</li><li>mein</li><li>sich</li><li>dieser</li><li>wer</li><li>niemand</li></ul></section>
      </div>
      <section class="lt-details lt-recognition" aria-labelledby="lern-tafel-pronomen-erkennen">
        <h3 id="lern-tafel-pronomen-erkennen">Erkennungszeichen</h3>
        <ul class="lt-variants"><li>steht für ein Nomen</li><li>begleitet ein Nomen</li><li>passt sich oft an Kasus / Numerus an</li></ul>
      </section>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-pronomen-merksatz"><h3 id="lern-tafel-pronomen-merksatz">Merksatz:</h3><p>Pronomen stehen für Nomen oder begleiten sie.</p></aside>`,
    adverbien: `
      ${editorialHeader('Adverbien', 'Umstandswörter')}
      <div class="lt-hero">
        <table class="lt-types lt-paired-types" aria-labelledby="lern-tafel-adverb-arten lern-tafel-adverb-paare">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col"><h3 id="lern-tafel-adverb-arten">Arten</h3></th><th scope="col"><h3 id="lern-tafel-adverb-paare">Beispielpaare</h3></th></tr></thead>
          <tbody>
            <tr><th scope="row">Lokal<wbr>adverbien</th><td><strong class="lt-ending">dort / hier</strong></td></tr>
            <tr><th scope="row">Temporal<wbr>adverbien</th><td><strong class="lt-ending">heute / gestern</strong></td></tr>
            <tr><th scope="row">Modal<wbr>adverbien</th><td><strong class="lt-ending">gern / sehr</strong></td></tr>
            <tr><th scope="row">Kausal<wbr>adverbien</th><td><strong class="lt-ending">deshalb / daher</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-adverb-angaben"><h3 id="lern-tafel-adverb-angaben">geben an ...</h3><ul class="lt-entry-list"><li>Ort</li><li>Zeit</li><li>Art und Weise</li><li>Grund</li></ul></section>
        <section aria-labelledby="lern-tafel-adverb-beispiele"><h3 id="lern-tafel-adverb-beispiele">Beispiele</h3><ul class="lt-entry-list"><li>dort</li><li>heute</li><li>gern</li><li>deshalb</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-adverb-fragen"><h3 id="lern-tafel-adverb-fragen">Fragen</h3><ul class="lt-entry-list"><li>Wo?</li><li>Wann?</li><li>Wie?</li><li>Warum?</li></ul></section>
        <section aria-labelledby="lern-tafel-adverb-merke"><h3 id="lern-tafel-adverb-merke">Merke</h3><ul class="lt-variants"><li>meist unveränderbar</li><li>beschreiben Handlung oder Satz genauer</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-adverb-merksatz"><h3 id="lern-tafel-adverb-merksatz">Merksatz:</h3><p>Adverbien machen Angaben zu Ort, Zeit, Art und Weise oder Grund.</p></aside>`,
    numerale: `
      ${editorialHeader('Numerale', 'Zahlwörter')}
      <div class="lt-hero">
        <table class="lt-types lt-paired-types" aria-labelledby="lern-tafel-numeral-arten lern-tafel-numeral-satz">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col"><h3 id="lern-tafel-numeral-arten">Arten</h3></th><th scope="col"><h3 id="lern-tafel-numeral-satz">Beispiele im Satz</h3></th></tr></thead>
          <tbody>
            <tr><th scope="row">Kardinal<wbr>zahlen</th><td><strong class="lt-ending">3</strong> Bücher</td></tr>
            <tr><th scope="row">Ordinal<wbr>zahlen</th><td>der <strong class="lt-ending">2.</strong> Platz</td></tr>
            <tr><th scope="row">Bruchzahlen</th><td><strong class="lt-ending">ein Viertel</strong></td></tr>
            <tr><th scope="row">unbestimmte Zahlwörter</th><td><strong class="lt-ending">mehrere</strong> Aufgaben</td></tr>
          </tbody>
        </table>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-numeral-angaben"><h3 id="lern-tafel-numeral-angaben">geben an ...</h3><ul class="lt-entry-list"><li>Anzahl</li><li>Reihenfolge</li><li>Teil eines Ganzen</li><li>ungefähre Menge</li></ul></section>
        <section aria-labelledby="lern-tafel-numeral-beispiele"><h3 id="lern-tafel-numeral-beispiele">Beispiele</h3><ul class="lt-entry-list"><li>drei</li><li>zweite</li><li>halb</li><li>viele</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-numeral-fragen"><h3 id="lern-tafel-numeral-fragen">Fragen</h3><ul class="lt-variants"><li>Wie viele?</li><li>Der wievielte?</li><li>Welcher Teil?</li></ul></section>
        <section aria-labelledby="lern-tafel-numeral-erkennen"><h3 id="lern-tafel-numeral-erkennen">Erkennungs<wbr>zeichen</h3><ul class="lt-variants"><li>Zahl oder Menge</li><li>oft vor Nomen</li><li>kann Reihenfolge zeigen</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-numeral-merksatz"><h3 id="lern-tafel-numeral-merksatz">Merksatz:</h3><p>Numerale nennen Zahlen, Mengen oder Reihenfolgen.</p></aside>`,
    praepositionen: `
      ${editorialHeader('Präpositionen', 'Verhältniswörter')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-praep-kasus">
          <h3 id="lern-tafel-praep-kasus">Kasus</h3>
          <dl class="lt-term-list">
            <div><dt><span class="lt-case-code">DAT</span> Dativ</dt><dd>→ Antwort auf: <strong>Wo?</strong></dd></div>
            <div><dt><span class="lt-case-code">AKK</span> Akkusativ</dt><dd>→ Antwort auf: <strong>Wohin?</strong></dd></div>
            <div><dt><span class="lt-case-code">GEN</span> Genitiv</dt><dd>→ <strong>Zugehörigkeit / Verhältnis</strong></dd></div>
          </dl>
        </section>
        <section aria-labelledby="lern-tafel-praep-wechsel">
          <h3 id="lern-tafel-praep-wechsel">Wechsel<wbr>präpositionen</h3>
          <p>an, auf, in, unter, vor, zwischen ...</p>
          <div class="lt-case-questions"><p><strong class="lt-ending">Wo?</strong><br>= Dativ</p><p><strong class="lt-ending">Wohin?</strong><br>= Akkusativ</p></div>
        </section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-praep-angaben"><h3 id="lern-tafel-praep-angaben">zeigen ...</h3><ul class="lt-entry-list"><li>Ort</li><li>Zeit</li><li>Grund</li><li>Verhältnis</li></ul></section>
        <section aria-labelledby="lern-tafel-praep-woerter"><h3 id="lern-tafel-praep-woerter">Beispiele</h3><ul class="lt-entry-list"><li>auf</li><li>mit</li><li>wegen</li><li>für</li></ul></section>
      </div>
      <div class="lt-details lt-context-pair">
        <section aria-labelledby="lern-tafel-praep-position"><h3 id="lern-tafel-praep-position">stehen oft vor …</h3><dl class="lt-term-list"><div><dt>Nomen</dt><dd>(z. B. der Tisch)</dd></div><div><dt>Pronomen</dt><dd>(z. B. ihm)</dd></div></dl></section>
        <section aria-labelledby="lern-tafel-praep-beispiele"><h3 id="lern-tafel-praep-beispiele">Beispiele</h3><ul class="lt-variants"><li><strong class="lt-ending">mit dem</strong> Fahrrad</li><li><strong class="lt-ending">für den</strong> Schüler</li><li><strong class="lt-ending">wegen des</strong> Regens</li><li><strong class="lt-ending">auf dem</strong> Tisch / <strong class="lt-ending">auf den</strong> Tisch</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-praep-merksatz"><h3 id="lern-tafel-praep-merksatz">Merksatz:</h3><p>Präpositionen verbinden Wörter und verlangen oft einen bestimmten Kasus.</p></aside>`,

    nomen: `
      ${editorialHeader('Nomen', 'Namenwörter / Hauptwörter')}
      <section class="lt-hero" aria-labelledby="lern-tafel-nomen-proben">
        <h3 id="lern-tafel-nomen-proben">Erkennungszeichen</h3>
        <table class="lt-types">
          <thead><tr><th scope="col">Probe</th><th scope="col">So geht es</th></tr></thead>
          <tbody>
            <tr><th scope="row">Artikelprobe</th><td>Passt <strong>der / die / das</strong> davor?</td></tr>
            <tr><th scope="row">Großschreibung</th><td><strong>Hund</strong>, <strong>Schule</strong>, <strong>Freude</strong>, <strong>Berlin</strong></td></tr>
            <tr><th scope="row">Pluralprobe</th><td><strong>der Hund – die Hunde</strong>. Nicht jedes Nomen hat einen Plural.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-nomen-bezeichnen"><h3 id="lern-tafel-nomen-bezeichnen">bezeichnen …</h3><ul class="lt-entry-list"><li>Menschen</li><li>Tiere</li><li>Dinge</li><li>Gefühle</li><li>Orte</li><li>Eigennamen</li></ul></section>
        <section aria-labelledby="lern-tafel-nomen-beispiele"><h3 id="lern-tafel-nomen-beispiele">Beispiele</h3><ul class="lt-entry-list"><li>Hund</li><li>Schule</li><li>Freude</li><li>Berlin</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-nomen-kasus">
          <h3 id="lern-tafel-nomen-kasus">Kasus</h3>
          <dl class="lt-term-list">
            <div><dt>Nominativ – <strong>Wer oder was?</strong></dt></div>
            <div><dt>Genitiv – <strong>Wessen?</strong></dt></div>
            <div><dt>Dativ – <strong>Wem?</strong></dt></div>
            <div><dt>Akkusativ – <strong>Wen oder was?</strong></dt></div>
          </dl>
        </section>
        <section aria-labelledby="lern-tafel-nomen-genus">
          <h3 id="lern-tafel-nomen-genus">Genus / Numerus</h3>
          <dl class="lt-term-list">
            <div><dt>maskulin – feminin – neutrum</dt><dd>Genus (grammatisches Geschlecht)</dd></div>
            <div><dt>Singular – Plural</dt><dd>Numerus (Zahl)</dd></div>
          </dl>
        </section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-nomen-merksatz"><h3 id="lern-tafel-nomen-merksatz">Merksatz:</h3><p>Nomen schreibt man groß.</p></aside>`,

    kasus: `
      ${editorialHeader('Kasus', 'Die 4 Fälle des Nomens', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-kasus-tabelle">
        <h3 id="lern-tafel-kasus-tabelle">Die 4 Fälle</h3>
        <table class="lt-types">
          <thead><tr><th scope="col">Fall und Form</th><th scope="col">Frage</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">Nominativ<br><em>der Hund</em></th><td>Wer oder was?</td><td><strong>Der Schüler</strong> liest.</td></tr>
            <tr><th scope="row">Genitiv<br><em>des Hundes</em></th><td>Wessen?</td><td>das Heft <strong>des Schülers</strong></td></tr>
            <tr><th scope="row">Dativ<br><em>dem Hund</em></th><td>Wem?</td><td>Ich helfe <strong>dem Schüler</strong>.</td></tr>
            <tr><th scope="row">Akkusativ<br><em>den Hund</em></th><td>Wen oder was?</td><td>Ich sehe <strong>den Schüler</strong>.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-kasus-anzeigen"><h3 id="lern-tafel-kasus-anzeigen">zeigt an …</h3><ul class="lt-entry-list"><li>Rolle im Satz</li><li>Fragen helfen</li><li>Artikel ändern sich</li></ul></section>
        <section aria-labelledby="lern-tafel-kasus-beispiel"><h3 id="lern-tafel-kasus-beispiel">Beispiel</h3><ul class="lt-variants"><li><strong>der</strong> Hund</li><li><strong>des</strong> Hundes</li><li><strong>dem</strong> Hund</li><li><strong>den</strong> Hund</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-kasus-hilfe"><h3 id="lern-tafel-kasus-hilfe">Das hilft beim Bestimmen</h3><p>Vergleiche die Formen: Der Artikel ändert sich, manchmal auch das Nomen: <em>der Hund</em> → <em>des Hundes</em>.</p><p>Wenn das Subjekt eine Nomengruppe oder ein Pronomen ist, steht es im Nominativ. Der Genitiv kann Besitz oder Zugehörigkeit ausdrücken.</p></section>
        <section aria-labelledby="lern-tafel-kasus-rollen"><h3 id="lern-tafel-kasus-rollen">Rollen</h3><dl class="lt-term-list"><div><dt>Nominativ</dt><dd>Subjekt</dd></div><div><dt>Genitiv</dt><dd>Besitz / Zugehörigkeit</dd></div><div><dt>Dativ</dt><dd>Wem?</dd></div><div><dt>Akkusativ</dt><dd>Wen oder was?</dd></div></dl></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-kasus-merksatz"><h3 id="lern-tafel-kasus-merksatz">Merksatz:</h3><p>Kasus zeigt, welche Rolle ein Nomen im Satz hat.</p></aside>`,

    'aktiv-passiv': `
      ${editorialHeader('Aktiv und Passiv', 'Wer handelt? Was geschieht?', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-aktivpassiv-vergleich">
        <h3 id="lern-tafel-aktivpassiv-vergleich">Aktiv und Passiv</h3>
        <table class="lt-types lt-paired-types">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col">Aktiv</th><th scope="col">Passiv</th></tr></thead>
          <tbody>
            <tr><th scope="row">Wer handelt?</th><td>Was geschieht?</td></tr>
            <tr><th scope="row">der Handelnde im Mittelpunkt</th><td>Handlung oder Ergebnis im Mittelpunkt</td></tr>
            <tr><th scope="row">Beispiel: Der Schüler öffnet die Tür.</th><td>Beispiel: Die Tür wird geöffnet.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro lt-case-pair">
        <section aria-labelledby="lern-tafel-vorgangspassiv"><h3 id="lern-tafel-vorgangspassiv">Vorgangspassiv</h3><ul class="lt-variants"><li>Bildung: werden + Partizip II</li><li>beschreibt einen Vorgang</li><li>Beispiel: Die Tür wird geöffnet.</li></ul></section>
        <section aria-labelledby="lern-tafel-zustandspassiv"><h3 id="lern-tafel-zustandspassiv">Zustandspassiv</h3><ul class="lt-variants"><li>Bildung: sein + Partizip II</li><li>beschreibt ein Ergebnis / einen Zustand</li><li>Beispiel: Die Tür ist geöffnet.</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-passiv-bilden">
          <h3 id="lern-tafel-passiv-bilden">So bildest du das Vorgangspassiv</h3>
          <ol class="lern-tafel-steps">
            <li>Akkusativobjekt wird Subjekt</li>
            <li>Verbform ändern</li>
            <li>Partizip II verwenden</li>
          </ol>
          <p><em>Der Schüler liest den Text.</em> → <strong>Der Text wird gelesen.</strong></p>
        </section>
        <section aria-labelledby="lern-tafel-passiv-vergleich">
          <h3 id="lern-tafel-passiv-vergleich">Vergleich</h3>
          <p><strong>Aktiv:</strong> Der Hausmeister schließt die Tür.<br><strong>Vorgangspassiv:</strong> Die Tür wird geschlossen.<br><strong>Zustandspassiv:</strong> Die Tür ist geschlossen.</p>
          <h3 class="lt-subhead">Merke</h3>
          <ul class="lt-variants"><li>Aktiv = Täter wichtig</li><li>Vorgangspassiv = Handlung wichtig</li><li>Zustandspassiv = Ergebnis wichtig</li><li>oft mit „von“ oder „durch“</li></ul>
        </section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-aktivpassiv-merksatz"><h3 id="lern-tafel-aktivpassiv-merksatz">Merksatz:</h3><p>Aktiv nennt den Handelnden, Passiv betont Handlung oder Zustand.</p></aside>`,

    bindewoerter: `
      ${editorialHeader('Konjunktionen und Subjunktionen', 'Verbindungswörter')}
      <section class="lt-hero" aria-labelledby="lern-tafel-binde-vergleich">
        <h3 id="lern-tafel-binde-vergleich">Konjunktionen und Subjunktionen</h3>
        <table class="lt-types lt-paired-types">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col">Konjunktionen</th><th scope="col">Subjunktionen</th></tr></thead>
          <tbody>
            <tr><th scope="row">verbinden Gleichrangiges</th><td>leiten Nebensätze ein</td></tr>
            <tr><th scope="row">oft Hauptsatz + Hauptsatz</th><td>oft Hauptsatz + Nebensatz</td></tr>
            <tr><th scope="row">und, oder, aber, denn</th><td>weil, dass, wenn, obwohl</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-binde-satzarten"><h3 id="lern-tafel-binde-satzarten">Satzarten</h3><dl class="lt-term-list"><div><dt>Satzreihe</dt><dd>Konjunktionen verbinden Hauptsatz + Hauptsatz.</dd></div><div><dt>Satzgefüge</dt><dd>Subjunktionen leiten einen Nebensatz ein.</dd></div></dl></section>
        <section aria-labelledby="lern-tafel-binde-verbposition"><h3 id="lern-tafel-binde-verbposition">Verbposition</h3><ul class="lt-variants"><li>Hauptsatz: Verb meist an 2. Stelle</li><li>Nebensatz: finites Verb am Ende</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-binde-beispiel-k"><h3 id="lern-tafel-binde-beispiel-k">Beispiel (Konjunktion)</h3><p>Ich lerne, <strong>und</strong> du schreibst.</p></section>
        <section aria-labelledby="lern-tafel-binde-beispiel-s"><h3 id="lern-tafel-binde-beispiel-s">Beispiel (Subjunktion)</h3><p>Ich lerne, <strong>weil</strong> ich morgen einen Test schreibe.</p><p class="lt-note">Nach <em>weil, dass, wenn</em> oder <em>obwohl</em> folgt ein Nebensatz mit dem finiten Verb am Ende.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-binde-merksatz"><h3 id="lern-tafel-binde-merksatz">Merksatz:</h3><p>Konjunktionen verbinden, Subjunktionen unterordnen.</p></aside>`,

    interjektionen: `
      ${editorialHeader('Interjektionen', 'Ausrufe / Lautäußerungen')}
      <section class="lt-hero" aria-labelledby="lern-tafel-interj-ausdruck">
        <table class="lt-types lt-paired-types" aria-labelledby="lern-tafel-interj-ausdruck lern-tafel-interj-beispiele">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col"><h3 id="lern-tafel-interj-ausdruck">drücken aus …</h3></th><th scope="col"><h3 id="lern-tafel-interj-beispiele">Beispiele</h3></th></tr></thead>
          <tbody>
            <tr><th scope="row">Freude</th><td>Hurra!</td></tr>
            <tr><th scope="row">Schmerz</th><td>Aua!</td></tr>
            <tr><th scope="row">Ekel</th><td>Igitt!</td></tr>
            <tr><th scope="row">Überraschung</th><td>Oh!</td></tr>
            <tr><th scope="row">Erleichterung</th><td>Puh!</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro lt-case-pair">
        <section aria-labelledby="lern-tafel-interj-merkmale"><h3 id="lern-tafel-interj-merkmale">Merkmale</h3><ul class="lt-variants"><li>spontane Reaktion</li><li>oft mit Ausrufezeichen</li><li>meist außerhalb des Satzbaus</li><li>unveränderbar</li></ul></section>
        <section aria-labelledby="lern-tafel-interj-situationen"><h3 id="lern-tafel-interj-situationen">typische Situationen</h3><ul class="lt-variants"><li>Freude → <em>Hurra!</em></li><li>Schmerz → <em>Aua!</em></li><li>Ekel → <em>Igitt!</em></li><li>Überraschung → <em>Huch!</em></li><li>Erleichterung → <em>Puh!</em></li></ul></section>
      </div>
      <section class="lt-details lt-recognition" aria-labelledby="lern-tafel-interj-satz"><h3 id="lern-tafel-interj-satz">im Satz</h3><ul class="lt-variants"><li><strong>Oh</strong>, das wusste ich nicht.</li><li><strong>Aua!</strong> Das tut weh.</li></ul><p class="lt-note">Interjektionen sind keine Satzglieder, auch wenn sie in der Nähe eines Satzes stehen. Sie werden nicht konjugiert oder dekliniert.</p></section>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-interj-merksatz"><h3 id="lern-tafel-interj-merksatz">Merksatz:</h3><p>Interjektionen drücken Gefühle oder spontane Reaktionen aus.</p></aside>`,

    konjugation: `
      ${editorialHeader('Konjugation', 'Verben verändern ihre Form', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-konj-praesens">
        <h3 id="lern-tafel-konj-praesens">Präsens von „gehen“</h3>
        <table class="lt-types lt-conj">
          <thead><tr><th scope="col">Person</th><th scope="col">Form</th></tr></thead>
          <tbody>
            <tr><th scope="row">ich</th><td>geh<strong class="lt-ending">e</strong></td></tr>
            <tr><th scope="row">du</th><td>geh<strong class="lt-ending">st</strong></td></tr>
            <tr><th scope="row">er/sie/es</th><td>geh<strong class="lt-ending">t</strong></td></tr>
            <tr><th scope="row">wir</th><td>geh<strong class="lt-ending">en</strong></td></tr>
            <tr><th scope="row">ihr</th><td>geh<strong class="lt-ending">t</strong></td></tr>
            <tr><th scope="row">sie</th><td>geh<strong class="lt-ending">en</strong></td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-konj-anpassen"><h3 id="lern-tafel-konj-anpassen">passt sich an …</h3><ul class="lt-entry-list"><li>Person</li><li>Numerus</li><li>Tempus</li><li>Modus</li></ul></section>
        <section aria-labelledby="lern-tafel-konj-person"><h3 id="lern-tafel-konj-person">Person</h3><ul class="lt-variants"><li>1. Person = ich / wir</li><li>2. Person = du / ihr</li><li>3. Person = er, sie, es / sie</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-konj-erkennen"><h3 id="lern-tafel-konj-erkennen">Erkennungszeichen</h3><ul class="lt-variants"><li>Verbform passt zur Person</li><li>Endung verändert sich</li><li>finite Verbform im Satz</li></ul></section>
        <section aria-labelledby="lern-tafel-konj-form"><h3 id="lern-tafel-konj-form">Infinitiv und Form</h3><dl class="lt-term-list"><div><dt>Infinitiv: gehen</dt></div><div><dt>konjugierte Form: gehe, gehst, geht</dt></div><div><dt>Stamm: geh-</dt></div><div><dt>Endungen: -e, -st, -t, -en</dt></div></dl></section>
      </div>
      <p class="lt-note">Numerus: Singular = Einzahl, Plural = Mehrzahl. Bei unregelmäßigen Verben gibt es Vokaländerungen: <em>laufen – läuft – lief</em>.</p>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-konj-merksatz"><h3 id="lern-tafel-konj-merksatz">Merksatz:</h3><p>Bei der Konjugation passt sich das Verb an Person und Zahl an.</p></aside>`,

    zeitformen: `
      ${editorialHeader('Zeitformen', 'Wann etwas geschieht', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-zeit-tabelle">
        <h3 id="lern-tafel-zeit-tabelle">Die 6 Zeitformen</h3>
        <table class="lt-types lt-zeit">
          <colgroup><col><col><col></colgroup>
          <thead><tr><th scope="col">Zeitform</th><th scope="col">Bildung</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">Präsens</th><td>einfache Form</td><td>ich lerne</td></tr>
            <tr><th scope="row">Präteritum</th><td>einfache Form</td><td>ich lernte</td></tr>
            <tr><th scope="row">Perfekt</th><td>habe / bin + Partizip II</td><td>ich habe gelernt</td></tr>
            <tr><th scope="row">Plusquamperfekt</th><td>hatte / war + Partizip II</td><td>ich hatte gelernt</td></tr>
            <tr><th scope="row">Futur I</th><td>werde + Infinitiv</td><td>ich werde lernen</td></tr>
            <tr><th scope="row">Futur II</th><td>werde + Partizip II + haben / sein</td><td>ich werde gelernt haben</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-zeit-zeigen"><h3 id="lern-tafel-zeit-zeigen">zeigen an …</h3><ul class="lt-entry-list"><li>Gegenwart</li><li>Vergangenheit</li><li>Vorvergangenheit</li><li>Zukunft</li></ul></section>
        <section aria-labelledby="lern-tafel-zeit-fragen"><h3 id="lern-tafel-zeit-fragen">Fragen</h3><ul class="lt-variants"><li>Was passiert jetzt?</li><li>Was passierte früher?</li><li>Was war schon passiert?</li><li>Was wird noch passieren?</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-zeit-beispielverb"><h3 id="lern-tafel-zeit-beispielverb">Beispielverb gehen</h3><ul class="lt-variants"><li>ich gehe</li><li>ich ging</li><li>ich bin gegangen</li><li>ich war gegangen</li><li>ich werde gehen</li><li>ich werde gegangen sein</li></ul></section>
        <section aria-labelledby="lern-tafel-zeit-merke"><h3 id="lern-tafel-zeit-merke">Merke</h3><ul class="lt-variants"><li>Perfekt wird oft mit haben / sein + Partizip II gebildet.</li><li>Futur I wird mit werden + Infinitiv gebildet.</li><li>Präsens und Präteritum sind einfache Formen.</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-zeit-merksatz"><h3 id="lern-tafel-zeit-merksatz">Merksatz:</h3><p>Zeitformen zeigen, wann etwas geschieht.</p></aside>`,

    modus: `
      ${editorialHeader('Modus', 'Aussageweise des Verbs', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-modus-formen">
        <h3 id="lern-tafel-modus-formen">Die 4 Formen</h3>
        <table class="lt-types lt-modus">
          <colgroup><col><col><col></colgroup>
          <thead><tr><th scope="col">Form</th><th scope="col">Bedeutung</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">Indikativ</th><td>Wirklichkeitsform</td><td>Ich lerne.</td></tr>
            <tr><th scope="row">Imperativ</th><td>Aufforderung</td><td>Lies! / Lest! / Lesen Sie!</td></tr>
            <tr><th scope="row">Konjunktiv I</th><td>indirekte Rede</td><td>Er sagt, er lerne.</td></tr>
            <tr><th scope="row">Konjunktiv II</th><td>Wunsch / Möglichkeit / Irreales</td><td>Wenn ich Zeit hätte, würde ich lernen.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-modus-zeigt"><h3 id="lern-tafel-modus-zeigt">zeigt an …</h3><ul class="lt-entry-list"><li>Wirklichkeit</li><li>Aufforderung</li><li>fremde Aussage</li><li>Wunsch / Möglichkeit / Irreales</li></ul></section>
        <section aria-labelledby="lern-tafel-modus-fragen"><h3 id="lern-tafel-modus-fragen">Erkennungsfragen</h3><ul class="lt-variants"><li>Ist es eine Tatsache?</li><li>Ist es eine Aufforderung?</li><li>Wird etwas wiedergegeben?</li><li>Ist es nur möglich oder gewünscht?</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-modus-merke"><h3 id="lern-tafel-modus-merke">Merke</h3><ul class="lt-variants"><li>Indikativ = normaler Aussagesatz</li><li>Imperativ = Befehl / Bitte</li><li>Konjunktiv I = Wiedergabe</li><li>Konjunktiv II = Irreales / Wunsch</li></ul></section>
        <section aria-labelledby="lern-tafel-modus-hinweis"><h3 id="lern-tafel-modus-hinweis">Hinweis</h3><p>Konjunktiv I gibt häufig fremde Aussagen wieder; Konjunktiv II zeigt Wunsch oder Irreales. <em>Würde</em> ist eine Umschreibung des Konjunktiv II.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-modus-merksatz"><h3 id="lern-tafel-modus-merksatz">Merksatz:</h3><p>Der Modus zeigt, wie eine Aussage gemeint ist.</p></aside>`,

    genus: `
      ${editorialHeader('Genus', 'Das grammatische Geschlecht', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-genus-tabelle">
        <h3 id="lern-tafel-genus-tabelle">die 3 Genera</h3>
        <table class="lt-types lt-genus">
          <colgroup><col><col><col></colgroup>
          <thead><tr><th scope="col">Genus</th><th scope="col">Artikel</th><th scope="col">Beispiele</th></tr></thead>
          <tbody>
            <tr><th scope="row">Maskulinum</th><td>der</td><td>der Tisch · der Hund · der Lehrer</td></tr>
            <tr><th scope="row">Femininum</th><td>die</td><td>die Lampe · die Schule · die Freiheit</td></tr>
            <tr><th scope="row">Neutrum</th><td>das</td><td>das Buch · das Kind · das Haus</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-genus-wichtig"><h3 id="lern-tafel-genus-wichtig">Wichtig</h3><ul class="lt-variants"><li>Genus am besten im Singular bestimmen</li><li>Nomen immer mit Artikel lernen</li></ul></section>
        <section aria-labelledby="lern-tafel-genus-achtung"><h3 id="lern-tafel-genus-achtung">Achtung</h3><p>natürliches und grammatisches Geschlecht sind nicht immer gleich</p><ul class="lt-variants"><li>das Mädchen</li><li>die Person</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-genus-artikel"><h3 id="lern-tafel-genus-artikel">Artikel</h3><dl class="lt-term-list"><div><dt>der</dt><dd>maskulin</dd></div><div><dt>die</dt><dd>feminin</dd></div><div><dt>das</dt><dd>neutrum</dd></div></dl></section>
        <section aria-labelledby="lern-tafel-genus-merke"><h3 id="lern-tafel-genus-merke">Merke</h3><p>Viele Suffixe zeigen das Genus: <strong>-ung</strong>, <strong>-heit</strong>, <strong>-keit</strong>, <strong>-schaft</strong> sind meist feminin. <strong>-er</strong>, <strong>-en</strong> sind oft maskulin.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-genus-merksatz"><h3 id="lern-tafel-genus-merksatz">Merksatz:</h3><p>Der Artikel zeigt meistens das Genus eines Nomens.</p></aside>`,

    numerus: `
      ${editorialHeader('Numerus', 'Einzahl oder Mehrzahl', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-numerus-tabelle">
        <h3 id="lern-tafel-numerus-tabelle">Singular und Plural</h3>
        <table class="lt-types lt-paired-types">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col">Singular</th><th scope="col">Plural</th></tr></thead>
          <tbody>
            <tr><th scope="row">eine Person / eine Sache</th><td>mehrere Personen / Sachen</td></tr>
            <tr><th scope="row">der Tisch</th><td>die Tische</td></tr>
            <tr><th scope="row">die Schule</th><td>die Schulen</td></tr>
            <tr><th scope="row">das Buch</th><td>die Bücher</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-numerus-bedeutet"><h3 id="lern-tafel-numerus-bedeutet">bedeutet …</h3><ul class="lt-entry-list"><li>Singular = Einzahl</li><li>Plural = Mehrzahl</li></ul></section>
        <section aria-labelledby="lern-tafel-numerus-beispiele"><h3 id="lern-tafel-numerus-beispiele">Beispiele</h3><ul class="lt-variants"><li>der Hund – die Hunde</li><li>das Kind – die Kinder</li><li>die Blume – die Blumen</li><li>das Auto – die Autos</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-numerus-pluralformen"><h3 id="lern-tafel-numerus-pluralformen">Häufige Pluralformen</h3><dl class="lt-term-list"><div><dt>-e:</dt><dd>Hunde</dd></div><div><dt>-er:</dt><dd>Kinder</dd></div><div><dt>-n / -en:</dt><dd>Blumen</dd></div><div><dt>-s:</dt><dd>Autos</dd></div><div><dt>Umlaut:</dt><dd>Äpfel</dd></div></dl></section>
        <section aria-labelledby="lern-tafel-numerus-erkennen"><h3 id="lern-tafel-numerus-erkennen">Erkennungszeichen</h3><p>Artikel und Verb beachten:</p><p><strong>Das Kind liest. / Die Kinder lesen.</strong></p><p class="lt-note"><strong>Achtung:</strong> die kann Singular oder Plural sein: die Katze / die Katzen.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-numerus-merksatz"><h3 id="lern-tafel-numerus-merksatz">Merksatz:</h3><p>Numerus zeigt, ob ein Nomen in der Einzahl oder Mehrzahl steht.</p></aside>`,

    deklination: `
      ${editorialHeader('Deklination', 'Nomen verändern ihre Form', '')}
      <section class="lt-hero" aria-labelledby="lern-tafel-dekl-formen">
        <h3 id="lern-tafel-dekl-formen">Beispiel</h3>
        <table class="lt-types lt-dekl">
          <thead><tr><th scope="col">Kasus</th><th scope="col">Form</th></tr></thead>
          <tbody>
            <tr><th scope="row">Nominativ</th><td><strong>der</strong> kleine Hund</td></tr>
            <tr><th scope="row">Genitiv</th><td><strong>des</strong> kleinen Hundes</td></tr>
            <tr><th scope="row">Dativ</th><td><strong>dem</strong> kleinen Hund</td></tr>
            <tr><th scope="row">Akkusativ</th><td><strong>den</strong> kleinen Hund</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-dekl-nach"><h3 id="lern-tafel-dekl-nach">verändert sich nach …</h3><ul class="lt-entry-list"><li>Kasus</li><li>Numerus</li><li>Genus</li></ul></section>
        <section aria-labelledby="lern-tafel-dekl-was"><h3 id="lern-tafel-dekl-was">Was verändert sich?</h3><ul class="lt-entry-list"><li>Artikel</li><li>Adjektiv</li><li>Nomen</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-dekl-wozu"><h3 id="lern-tafel-dekl-wozu">Wozu?</h3><ul class="lt-variants"><li>zeigt die Rolle im Satz</li><li>macht Sätze eindeutig</li></ul><p class="lt-note"><strong>Beispielsatz:</strong> Der Junge gibt dem Mädchen den Ball.</p></section>
        <section aria-labelledby="lern-tafel-dekl-wichtige-formen"><h3 id="lern-tafel-dekl-wichtige-formen">Wichtige Formen</h3><ul class="lt-variants"><li>Genitiv oft mit -s / -es</li><li>Dativ Plural oft mit -n</li></ul><p class="lt-note">Erkennungszeichen: der – des – dem – den; Artikel und Adjektiv passen zusammen.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-dekl-merksatz"><h3 id="lern-tafel-dekl-merksatz">Merksatz:</h3><p>Bei der Deklination verändern sich Nomen, Artikel und Adjektive.</p></aside>`,
    subjekt: `
      ${editorialHeaderFree('Subjekt', 'Das Subjekt ist ein Satzglied. Es sagt, <strong>wer oder was</strong> etwas tut, ist oder erlebt.')}
      <section class="lt-hero" aria-labelledby="lern-tafel-subjekt-frage">
        <h3 id="lern-tafel-subjekt-frage">Frage und Antwort</h3>
        <table class="lt-types">
          <thead><tr><th scope="col">Frage</th><th scope="col">Antwort</th></tr></thead>
          <tbody>
            <tr><th scope="row">Wer oder was bellt?</th><td><strong>Der Hund</strong>.</td></tr>
            <tr><th scope="row">Wer oder was schreibt einen Test?</th><td><strong>Die Klasse</strong>.</td></tr>
            <tr><th scope="row">Wer oder was spielt?</th><td><strong>Die Kinder</strong>.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-subjekt-finden"><h3 id="lern-tafel-subjekt-finden">So findest du das Subjekt</h3><ol class="lern-tafel-steps"><li><strong>Frage:</strong> Wer oder was tut etwas?</li><li><strong>Antworte:</strong> Das ist das Subjekt.</li><li><strong>Prüfe:</strong> Subjekt und Prädikat passen in Person und Numerus zusammen.</li></ol></section>
        <section aria-labelledby="lern-tafel-subjekt-merkmale"><h3 id="lern-tafel-subjekt-merkmale">Merkmale</h3><ul class="lt-variants"><li>kann ein Nomen, eine Nomengruppe oder ein Pronomen sein</li><li>kann auch eine Infinitivgruppe oder ein Nebensatz sein</li><li>muss nicht am Satzanfang stehen</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-subjekt-beispiele"><h3 id="lern-tafel-subjekt-beispiele">Satzbeispiele</h3><p class="lt-note"><strong>Fett</strong> = Subjekt · <span class="lt-underline">Unterstrichen</span> = Prädikat (Satzkern)</p><ul class="lt-variants"><li><strong>Der Hund</strong> <span class="lt-underline">bellt</span>.</li><li><strong>Die Klasse</strong> <span class="lt-underline">schreibt</span> einen Test.</li><li><strong>Die Kinder</strong> <span class="lt-underline">spielen</span>.</li></ul></section>
        <section aria-labelledby="lern-tafel-subjekt-achtung"><h3 id="lern-tafel-subjekt-achtung">Achtung</h3><p>Das erste Satzglied ist nicht automatisch das Subjekt.</p><p><em>Nach der Schule fährt <strong>Lina</strong> nach Hause.</em> Das Subjekt ist <strong>Lina</strong>.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-subjekt-merksatz"><h3 id="lern-tafel-subjekt-merksatz">Merksatz:</h3><p>Das Subjekt sagt, wer oder was etwas tut, ist oder erlebt.</p></aside>`,

    praedikat: `
      ${editorialHeaderFree('Prädikat', 'Das Prädikat ist der <strong>Verbteil</strong> des Satzes. Es sagt, was geschieht oder was jemand tut.')}
      <section class="lt-hero" aria-labelledby="lern-tafel-praedikat-beispiele-hero">
        <h3 id="lern-tafel-praedikat-beispiele-hero">Prädikat im Satz</h3>
        <table class="lt-types lt-praedikat">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col">Satz</th><th scope="col">Prädikat</th></tr></thead>
          <tbody>
            <tr><th scope="row">Der Hund <strong>bellt</strong> laut.</th><td><strong>bellt</strong></td></tr>
            <tr><th scope="row">Mia <strong>hat</strong> den Text <strong>geschrieben</strong>.</th><td><strong>hat geschrieben</strong></td></tr>
            <tr><th scope="row">Tom <strong>steht</strong> jeden Morgen früh <strong>auf</strong>.</th><td><strong>steht auf</strong></td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-praedikat-finden"><h3 id="lern-tafel-praedikat-finden">So findest du das Prädikat</h3><ol class="lern-tafel-steps"><li><strong>Orientiere dich:</strong> Was geschieht? Was tut jemand?</li><li><strong>Suche die konjugierte Verbform:</strong> Im Aussagesatz steht sie in der Regel nach dem ersten Satzglied, nicht unbedingt als zweites Wort.</li><li><strong>Suche weitere Verbteile:</strong> Gehört ein Partizip oder der abgetrennte Teil eines Verbs dazu? Markiere alle Teile.</li></ol></section>
        <section aria-labelledby="lern-tafel-praedikat-fragen"><h3 id="lern-tafel-praedikat-fragen">Fragen</h3><ul class="lt-variants"><li>Was geschieht?</li><li>Was tut jemand?</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-praedikat-arten"><h3 id="lern-tafel-praedikat-arten">einteilig und mehrteilig</h3><ul class="lt-variants"><li>einteilig: <strong>bellt</strong></li><li>mehrteilig: <strong>hat geschrieben</strong>, <strong>steht … auf</strong></li></ul></section>
        <section aria-labelledby="lern-tafel-praedikat-achtung"><h3 id="lern-tafel-praedikat-achtung">Achtung</h3><p>Bei mehrteiligen Prädikaten nicht nur das Hilfsverb markieren: <em>hat geschrieben</em> gehört zusammen.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-praedikat-merksatz"><h3 id="lern-tafel-praedikat-merksatz">Merksatz:</h3><p>Bei einem mehrteiligen Prädikat gehören alle Verbteile dazu. Nur „hat“ oder nur „geschrieben“ reicht nicht.</p></aside>`,

    objekte: `
      ${editorialHeaderFree('Objekte', 'Objekte ergänzen das Prädikat. Sie zeigen, auf wen oder was sich eine Handlung bezieht.')}
      <section class="lt-hero" aria-labelledby="lern-tafel-objekte-tabelle">
        <h3 id="lern-tafel-objekte-tabelle">Vier Objektarten</h3>
        <table class="lt-types lt-objekte">
          <colgroup><col><col><col></colgroup>
          <thead><tr><th scope="col">Objekt</th><th scope="col">Frage</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">Akkusativobjekt</th><td>Wen oder was?</td><td>Mia liest <strong>ein Buch</strong>.</td></tr>
            <tr><th scope="row">Dativobjekt</th><td>Wem?</td><td>Tom hilft <strong>seinem Bruder</strong>.</td></tr>
            <tr><th scope="row">Genitivobjekt</th><td>Wessen?</td><td>Der Plan bedarf <strong>einer Erklärung</strong>.</td></tr>
            <tr><th scope="row">Präpositionalobjekt</th><td>Worauf? Woran? Womit?</td><td>Wir denken <strong>an den Ausflug</strong>.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-objekte-zwei"><h3 id="lern-tafel-objekte-zwei">Zwei Objekte in einem Satz</h3><p>Lina schenkt <strong>ihrer Freundin</strong> <strong>ein Bild</strong>.</p><p>Wem schenkt Lina ein Bild? – <strong>ihrer Freundin</strong> (Dativobjekt).<br>Was schenkt Lina ihrer Freundin? – <strong>ein Bild</strong> (Akkusativobjekt).</p></section>
        <section aria-labelledby="lern-tafel-objekte-merkmal"><h3 id="lern-tafel-objekte-merkmal">Merkmale</h3><ul class="lt-variants"><li>Objekte ergänzen das Prädikat.</li><li>Das Verb bestimmt oft, welches Objekt passt.</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-objekte-verwechseln"><h3 id="lern-tafel-objekte-verwechseln">Präpositionalobjekt oder Ortsangabe?</h3><p><em>Ich warte <strong>auf den Bus</strong>.</em> – Worauf warte ich? <strong>Präpositionalobjekt:</strong> warten auf.</p><p><em>Ich warte <strong>an der Haltestelle</strong>.</em> – Wo warte ich? <strong>Adverbiale Bestimmung des Ortes.</strong></p></section>
        <section aria-labelledby="lern-tafel-objekte-achtung"><h3 id="lern-tafel-objekte-achtung">Achtung</h3><p>Präpositionalobjekt und adverbiale Bestimmung nicht verwechseln. Achte auf Verb und Frage.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-objekte-merksatz"><h3 id="lern-tafel-objekte-merksatz">Merksatz:</h3><p>Objekte ergänzen das Prädikat. Du findest sie mit den passenden Fragen.</p></aside>`,

    adverbiale: `
      ${editorialHeaderFree('Adverbiale Bestimmungen', 'Adverbiale Bestimmungen geben genauere Informationen zu den <strong>Umständen</strong> einer Handlung.')}
      <section class="lt-hero" aria-labelledby="lern-tafel-adverbiale-arten">
        <h3 id="lern-tafel-adverbiale-arten">Arten</h3>
        <table class="lt-types lt-adverbial">
          <colgroup><col><col><col></colgroup>
          <thead><tr><th scope="col">Art</th><th scope="col">Fragen</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">lokal</th><td>Wo? Wohin? Woher?</td><td>auf dem Schulhof</td></tr>
            <tr><th scope="row">temporal</th><td>Wann? Wie lange? Wie oft?</td><td>morgen</td></tr>
            <tr><th scope="row">kausal</th><td>Warum? Weshalb?</td><td>Wegen des Regens</td></tr>
            <tr><th scope="row">modal</th><td>Wie? Womit? Auf welche Weise?</td><td>sehr sorgfältig</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-adverbiale-beispiele"><h3 id="lern-tafel-adverbiale-beispiele">Beispiele im Satz</h3><ul class="lt-variants"><li>Die Kinder spielen <strong>auf dem Schulhof</strong>.</li><li>Wir schreiben <strong>morgen</strong> einen Test.</li><li><strong>Wegen des Regens</strong> bleiben wir drinnen.</li><li>Tom arbeitet <strong>sehr sorgfältig</strong>.</li></ul></section>
        <section aria-labelledby="lern-tafel-adverbiale-wichtig"><h3 id="lern-tafel-adverbiale-wichtig">Wichtig</h3><p>Ein Satz kann mehrere adverbiale Bestimmungen enthalten.</p><p><strong>Am Montag</strong> fährt Lina <strong>mit dem Bus</strong> <strong>zur Schule</strong>.</p><ul class="lt-variants"><li>temporal: Am Montag</li><li>modal: mit dem Bus</li><li>lokal: zur Schule</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-adverbiale-achtung"><h3 id="lern-tafel-adverbiale-achtung">Achtung – nicht verwechseln mit Präpositionalobjekt!</h3><p><em>Ich denke <strong>an den Test</strong>.</em> = <strong>Präpositionalobjekt</strong> (Ergänzung nach einer Präposition).</p><p><em>Ich sitze <strong>an meinem Platz</strong>.</em> = <strong>lokale adverbiale Bestimmung</strong> (Umstand des Ortes (Wo?)).</p></section>
        <section aria-labelledby="lern-tafel-adverbiale-tipp"><h3 id="lern-tafel-adverbiale-tipp">Tipp</h3><p>Stelle die Fragen zu den Umständen – so findest du die adverbialen Bestimmungen!</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-adverbiale-merksatz"><h3 id="lern-tafel-adverbiale-merksatz">Merksatz:</h3><p>Adverbiale Bestimmungen geben an, wo, wann, warum oder wie etwas geschieht.</p></aside>`,

    attribute: `
      ${editorialHeaderFree('Attribute', 'Attribute beschreiben ein <strong>Nomen</strong> genauer. Sie sind keine eigenen Satzglieder, sondern Teile eines Satzglieds.')}
      <section class="lt-hero" aria-labelledby="lern-tafel-attribute-beispiele">
        <h3 id="lern-tafel-attribute-beispiele">Beispiele</h3>
        <table class="lt-types lt-attribute">
          <colgroup><col><col></colgroup>
          <thead><tr><th scope="col">Satz oder Wortgruppe</th><th scope="col">Attribut</th></tr></thead>
          <tbody>
            <tr><th scope="row">der <strong>kleine</strong> Hund</th><td>Attribut: <strong>kleine</strong></td></tr>
            <tr><th scope="row">das Fahrrad <strong>meines Bruders</strong></th><td>Attribut: <strong>meines Bruders</strong></td></tr>
            <tr><th scope="row">die Schülerin <strong>mit dem roten Rucksack</strong></th><td>Attribut: <strong>mit dem roten Rucksack</strong></td></tr>
            <tr><th scope="row">Das Buch, <strong>das ich lese</strong>, ist spannend.</th><td>Attributsatz: <strong>das ich lese</strong></td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-attribute-arten"><h3 id="lern-tafel-attribute-arten">Attributarten</h3><ul class="lt-variants"><li><strong>Adjektivattribut:</strong> Ein Adjektiv beschreibt das Nomen.</li><li><strong>Genitivattribut:</strong> Ein Genitiv drückt Zugehörigkeit aus.</li><li><strong>Präpositionalattribut:</strong> Eine Präpositionalgruppe beschreibt das Nomen.</li><li><strong>Apposition:</strong> Ein Nomen oder Name erklärt das Bezugswort genauer.</li><li><strong>Attributsatz / Relativsatz:</strong> Ein Satz gibt zusätzliche Informationen zum Nomen.</li></ul></section>
        <section aria-labelledby="lern-tafel-attribute-wichtig"><h3 id="lern-tafel-attribute-wichtig">Wichtig</h3><ul class="lt-variants"><li>Attribute gehören immer zu einem Bezugswort.</li><li>Sie beantworten oft die Fragen: Was für ein? Welche? Wessen?</li><li>Das ganze Wort bzw. die ganze Wortgruppe kann Subjekt oder Objekt sein.</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-attribute-achtung"><h3 id="lern-tafel-attribute-achtung">Attribut oder adverbiale Bestimmung?</h3><p>Achte auf die Funktion!</p><p><em>Der Junge <strong>mit dem Fahrrad</strong> wartet.</em> = Attribut</p><p><em>Der Junge fährt <strong>mit dem Fahrrad</strong>.</em> = adverbiale Bestimmung</p></section>
        <section aria-labelledby="lern-tafel-attribute-tipp"><h3 id="lern-tafel-attribute-tipp">Tipp</h3><p>Finde zuerst das Bezugswort – dann siehst du das Attribut!</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-attribute-merksatz"><h3 id="lern-tafel-attribute-merksatz">Merksatz:</h3><p>Attribute beschreiben ein Nomen genauer und gehören zu einem Satzglied.</p></aside>`,

    hauptsatz: `
      ${editorialHeaderFree('Hauptsatz', 'Ein Hauptsatz ist ein selbstständiger Satz. Er kann meistens allein stehen und enthält in der Regel Subjekt und Prädikat.')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-hauptsatz-merkmale"><h3 id="lern-tafel-hauptsatz-merkmale">Merkmale</h3><ul class="lt-variants"><li>kann allein stehen</li><li>meist Subjekt + Prädikat</li><li>im Aussagesatz: finites Verb an 2. Stelle</li></ul></section>
        <section aria-labelledby="lern-tafel-hauptsatz-beispiele"><h3 id="lern-tafel-hauptsatz-beispiele">Beispiele</h3><ul class="lt-variants"><li>Mia <strong>liest</strong> ein Buch.</li><li>Heute <strong>schreibt</strong> die Klasse einen Test.</li><li>Tom <strong>hat</strong> seine Hausaufgaben vergessen.</li></ul></section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-hauptsatz-erkennen"><h3 id="lern-tafel-hauptsatz-erkennen">Erkennen</h3><ul class="lt-variants"><li>ergibt allein Sinn</li><li>Verb meist an 2. Stelle</li><li>kein Einleitewort nötig</li></ul></section>
        <section aria-labelledby="lern-tafel-hauptsatz-verbposition"><h3 id="lern-tafel-hauptsatz-verbposition">Verbposition</h3><ol class="lt-variants"><li>Mia <strong>liest</strong> ein Buch.</li><li>Heute <strong>liest</strong> Mia ein Buch.</li><li>Den Text <strong>hat</strong> Mia <strong>gelesen</strong>.</li></ol><p class="lt-note">Das finite Verb steht im Hauptsatz meist an 2. Stelle.</p></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-hauptsatz-klammer"><h3 id="lern-tafel-hauptsatz-klammer">Satzklammer</h3><p>Tom <strong>hat</strong> seine Hausaufgaben <strong>vergessen</strong>.</p><ul class="lt-variants"><li><strong>hat</strong> = linke Satzklammer</li><li><strong>vergessen</strong> = rechte Satzklammer</li></ul></section>
        <section aria-labelledby="lern-tafel-hauptsatz-achtung"><h3 id="lern-tafel-hauptsatz-achtung">Achtung</h3><p><strong>Hauptsatz:</strong> Mia <strong>liest</strong> ein Buch.</p><p><strong>Nebensatz:</strong> weil Mia ein Buch <strong>liest</strong></p><p>Der Hauptsatz kann allein stehen.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-hauptsatz-merksatz"><h3 id="lern-tafel-hauptsatz-merksatz">Merksatz:</h3><p>Ein Hauptsatz kann allein stehen. Im Aussagesatz steht das finite Verb meistens an zweiter Stelle.</p></aside>`,

    nebensatz: `
      ${editorialHeaderFree('Nebensatz', 'Ein Nebensatz ist ein <strong>abhängiger Satz</strong>. Er kann meist nicht allein stehen und hängt von einem Hauptsatz ab.')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-nebensatz-merkmale"><h3 id="lern-tafel-nebensatz-merkmale">Merkmale</h3><ul class="lt-variants"><li>kann meist nicht allein stehen</li><li>oft mit Einleitewort</li><li>finites Verb meist am Ende</li></ul></section>
        <section aria-labelledby="lern-tafel-nebensatz-einleite"><h3 id="lern-tafel-nebensatz-einleite">Einleitewörter</h3><ul class="lt-entry-list"><li>weil</li><li>dass</li><li>wenn</li><li>obwohl</li></ul></section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-nebensatz-beispiele"><h3 id="lern-tafel-nebensatz-beispiele">Beispiele</h3><ul class="lt-variants"><li>weil Mia krank <strong>ist</strong></li><li>dass Tom später <strong>kommt</strong></li><li>wenn der Bus <strong>kommt</strong></li></ul></section>
        <section aria-labelledby="lern-tafel-nebensatz-erkennen"><h3 id="lern-tafel-nebensatz-erkennen">Erkennen</h3><ul class="lt-variants"><li>braucht oft einen Hauptsatz</li><li>Einleitewort suchen</li><li>Verb am Ende prüfen</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-nebensatz-im-satz"><h3 id="lern-tafel-nebensatz-im-satz">Im Satz</h3><p>Mia bleibt zu Hause, <strong>weil sie krank ist</strong>.</p><p class="lt-note">Hauptsatz: Mia bleibt zu Hause. · Nebensatz: weil sie krank ist.</p><p><strong>Obwohl es regnet</strong>, spielen wir draußen.</p><p class="lt-note">Nebensatz: Obwohl es regnet. · Hauptsatz: spielen wir draußen.</p></section>
        <section aria-labelledby="lern-tafel-nebensatz-achtung"><h3 id="lern-tafel-nebensatz-achtung">Achtung</h3><p><strong>Hauptsatz:</strong> Mia <strong>liest</strong> ein Buch.</p><p><strong>Nebensatz:</strong> weil Mia ein Buch <strong>liest</strong></p><p>Nebensätze werden mit Komma abgetrennt.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-nebensatz-merksatz"><h3 id="lern-tafel-nebensatz-merksatz">Merksatz:</h3><p>Ein Nebensatz hängt von einem Hauptsatz ab. Das finite Verb steht meistens am Ende.</p></aside>`,

    satzreihe: `
      ${editorialHeaderFree('Satzreihe', 'Eine Satzreihe verbindet mindestens zwei <strong>gleichrangige Hauptsätze</strong>. Beide Teile können meistens allein stehen.')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-satzreihe-merkmale"><h3 id="lern-tafel-satzreihe-merkmale">Merkmale</h3><ul class="lt-variants"><li>besteht aus mindestens 2 Hauptsätzen</li><li>beide Teile können allein stehen</li><li>oft mit Komma oder Konjunktion</li></ul></section>
        <section aria-labelledby="lern-tafel-satzreihe-verbindungen"><h3 id="lern-tafel-satzreihe-verbindungen">Verbindungen</h3><ul class="lt-entry-list"><li>und</li><li>oder</li><li>aber</li><li>denn</li><li>Komma</li></ul></section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-satzreihe-beispiele"><h3 id="lern-tafel-satzreihe-beispiele">Beispiele</h3><ul class="lt-variants"><li>Mia liest, Tom schreibt.</li><li>Der Hund bellt <strong>und</strong> die Katze schläft.</li><li>Ich bleibe zu Hause, <strong>denn</strong> ich bin krank.</li></ul></section>
        <section aria-labelledby="lern-tafel-satzreihe-erkennen"><h3 id="lern-tafel-satzreihe-erkennen">Erkennen</h3><ul class="lt-variants"><li>2 finite Verben</li><li>2 selbstständige Hauptsätze</li><li>keine Unterordnung</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-satzreihe-satzbau"><h3 id="lern-tafel-satzreihe-satzbau">Satzbau</h3><p><strong>Hauptsatz + Hauptsatz</strong></p><p class="lt-note">Beide Teile sind gleichrangig.</p></section>
        <section aria-labelledby="lern-tafel-satzreihe-achtung"><h3 id="lern-tafel-satzreihe-achtung">Achtung</h3><p><em>Ich bleibe zu Hause, <strong>denn</strong> ich bin krank.</em> = Satzreihe</p><p><em>Ich bleibe zu Hause, <strong>weil</strong> ich krank bin.</em> = kein Satzreihe / Satzgefüge</p><p class="lt-note">Nach <em>denn</em> folgt ein Hauptsatz. Nach <em>weil</em> folgt ein Nebensatz.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-satzreihe-merksatz"><h3 id="lern-tafel-satzreihe-merksatz">Merksatz:</h3><p>Eine Satzreihe verbindet gleichrangige Hauptsätze.</p></aside>`,

    satzgefuege: `
      ${editorialHeaderFree('Satzgefüge', 'Ein Satzgefüge besteht aus mindestens einem <strong>Hauptsatz</strong> und einem <strong>Nebensatz</strong>. Der Nebensatz ist dem Hauptsatz untergeordnet.')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-satzgefuege-merkmale"><h3 id="lern-tafel-satzgefuege-merkmale">Merkmale</h3><ul class="lt-variants"><li>verbindet selbstständigen und abhängigen Satz</li><li>Nebensatz oft mit Einleitewort</li><li>Komma trennt die Satzteile</li></ul></section>
        <section aria-labelledby="lern-tafel-satzgefuege-einleite"><h3 id="lern-tafel-satzgefuege-einleite">Einleitewörter</h3><ul class="lt-entry-list"><li>weil</li><li>dass</li><li>wenn</li><li>obwohl</li><li>damit</li></ul></section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-satzgefuege-beispiele"><h3 id="lern-tafel-satzgefuege-beispiele">Beispiele</h3><ul class="lt-variants"><li>Mia bleibt zu Hause, <strong>weil sie krank ist</strong>.</li><li>Ich hoffe, <strong>dass du kommst</strong>.</li><li><strong>Obwohl es regnet</strong>, spielen wir draußen.</li></ul></section>
        <section aria-labelledby="lern-tafel-satzgefuege-erkennen"><h3 id="lern-tafel-satzgefuege-erkennen">Erkennen</h3><ul class="lt-variants"><li>ein Hauptsatz kann allein stehen</li><li>Nebensatz: Verb meist am Ende</li><li>Unterordnung statt Gleichrangigkeit</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-satzgefuege-stellung"><h3 id="lern-tafel-satzgefuege-stellung">Stellung</h3><ul class="lt-variants"><li>Hauptsatz + Nebensatz</li><li>Nebensatz + Hauptsatz</li><li>eingeschobener Nebensatz</li></ul></section>
        <section aria-labelledby="lern-tafel-satzgefuege-achtung"><h3 id="lern-tafel-satzgefuege-achtung">Achtung</h3><p><strong>Satzreihe:</strong> Mia lernt, <strong>denn</strong> morgen schreibt sie einen Test.</p><p><strong>Satzgefüge:</strong> Mia lernt, <strong>weil</strong> sie morgen einen Test schreibt.</p><p class="lt-note"><em>Denn</em> leitet einen Hauptsatz ein, <em>weil</em> einen Nebensatz.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-satzgefuege-merksatz"><h3 id="lern-tafel-satzgefuege-merksatz">Merksatz:</h3><p>Ein Satzgefüge besteht aus Hauptsatz und Nebensatz.</p></aside>`,

    infinitivgruppe: `
      ${editorialHeaderFree('Infinitivgruppe', 'Eine Infinitivgruppe enthält ein Verb in der <strong>Grundform</strong>, meistens mit <em>zu</em>. Sie hat kein eigenes finites Verb.')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-infinitiv-merkmale"><h3 id="lern-tafel-infinitiv-merkmale">Merkmale</h3><ul class="lt-variants"><li>Verb in Grundform</li><li>meist mit zu</li><li>kein eigenes finites Verb</li></ul></section>
        <section aria-labelledby="lern-tafel-infinitiv-formen"><h3 id="lern-tafel-infinitiv-formen">Typische Formen</h3><ul class="lt-variants"><li>um … zu</li><li>ohne … zu</li><li>statt … zu</li></ul></section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-infinitiv-beispiele"><h3 id="lern-tafel-infinitiv-beispiele">Beispiele</h3><ul class="lt-variants"><li>den Text zu lesen</li><li>um den Test zu bestehen</li><li>ohne sich zu verabschieden</li><li>statt zu schlafen</li></ul></section>
        <section aria-labelledby="lern-tafel-infinitiv-funktion"><h3 id="lern-tafel-infinitiv-funktion">Funktion</h3><ul class="lt-variants"><li>Ergänzung zum Verb</li><li>Ziel / Zweck</li><li>Begleitumstand oder Ersatzhandlung</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-infinitiv-im-satz"><h3 id="lern-tafel-infinitiv-im-satz">Im Satz</h3><p>Mia versucht, <strong>den Text zu verstehen</strong>.</p><p>Tom lernt, <strong>um den Test zu bestehen</strong>.</p></section>
        <section aria-labelledby="lern-tafel-infinitiv-achtung"><h3 id="lern-tafel-infinitiv-achtung">Achtung</h3><p>Nicht nur <em>zu</em> markieren!</p><p>Infinitivgruppe = <strong>den Text zu verstehen</strong></p><p class="lt-note">Komma oft bei längeren Gruppen und bei <em>um</em> / <em>ohne</em> / <em>statt</em>.</p></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-infinitiv-merksatz"><h3 id="lern-tafel-infinitiv-merksatz">Merksatz:</h3><p>Eine Infinitivgruppe enthält meist zu + Infinitiv und kein finites Verb.</p></aside>`,

    partizipgruppe: `
      ${editorialHeaderFree('Partizipgruppe', 'Eine Partizipialgruppe enthält ein <strong>Partizip</strong>. Sie hat kein eigenes finites Verb und kann Nebensätze verkürzen oder Nomen genauer beschreiben.')}
      <div class="lt-hero lt-case-pair">
        <section aria-labelledby="lern-tafel-partizip-formen-1"><h3 id="lern-tafel-partizip-formen-1">Partizip I</h3><ul class="lt-variants"><li>lachend</li><li>wartend</li></ul></section>
        <section aria-labelledby="lern-tafel-partizip-formen-2"><h3 id="lern-tafel-partizip-formen-2">Partizip II</h3><ul class="lt-variants"><li>geöffnet</li><li>geschrieben</li></ul></section>
      </div>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-partizip-merkmale"><h3 id="lern-tafel-partizip-merkmale">Merkmale</h3><ul class="lt-variants"><li>enthält Partizip I oder II</li><li>kann Nebensatz verkürzen</li><li>kann auch Attribut sein</li></ul></section>
        <section aria-labelledby="lern-tafel-partizip-erkennen"><h3 id="lern-tafel-partizip-erkennen">Erkennen</h3><ul class="lt-variants"><li>Partizip suchen</li><li>kein finites Verb</li><li>ganze Gruppe markieren</li></ul></section>
      </div>
      <div class="lt-details">
        <section aria-labelledby="lern-tafel-partizip-beispiele"><h3 id="lern-tafel-partizip-beispiele">Beispiele</h3><ul class="lt-variants"><li><strong>Lachend</strong> betrat Mia den Raum.</li><li><strong>Vom Regen überrascht</strong>, liefen wir nach Hause.</li><li>der <strong>wartende</strong> Schüler</li><li>das <strong>geöffnete</strong> Fenster</li></ul></section>
        <section aria-labelledby="lern-tafel-partizip-verwendung"><h3 id="lern-tafel-partizip-verwendung">Verwendung</h3><ul class="lt-variants"><li>verkürzter Nebensatz</li><li>Attribut zum Nomen</li><li>oft mit Komma bei längeren Gruppen</li></ul></section>
      </div>
      <p class="lt-note"><strong>Achtung:</strong> Unklare Bezugsverhältnisse vermeiden! <em>Ungünstig:</em> Lachend fiel das Buch vom Tisch. <em>Besser:</em> Lachend stieß Tom das Buch vom Tisch.</p>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-partizip-merksatz"><h3 id="lern-tafel-partizip-merksatz">Merksatz:</h3><p>Partizipgruppen enthalten ein Partizip und verkürzen oft Nebensätze oder beschreiben Nomen genauer.</p></aside>`,

    feldermodell: `
      ${editorialHeaderFree('Feldermodell', 'Das Feldermodell beschreibt, wie ein deutscher Satz aufgebaut ist. Es ordnet Satzteile in Vorfeld, linke Satzklammer, Mittelfeld, rechte Satzklammer und Nachfeld.')}
      <section class="lt-hero" aria-labelledby="lern-tafel-field-uebersicht">
        <h3 id="lern-tafel-field-uebersicht">Die Felder im Überblick</h3>
        <table class="lt-types lt-field">
          <colgroup><col><col><col></colgroup>
          <thead><tr><th scope="col">Feld</th><th scope="col">Was steht hier?</th><th scope="col">Beispiel</th></tr></thead>
          <tbody>
            <tr><th scope="row">Koordinations<wbr>feld (KO)</th><td>Begrüßungen, Ausrufe oder verbindende Wörter vor dem eigentlichen Satz</td><td>„Und“, „Aber“, „Hey“, „Maria,“</td></tr>
            <tr><th scope="row">Vorfeld (VF)</th><td>Ein Satzglied vor dem Verb</td><td>„Der Hund“ bellt.</td></tr>
            <tr><th scope="row">Linke Satzklammer (LSK)</th><td>Das finite Verb im Hauptsatz oder Einleitewörter wie dass und weil im Nebensatz</td><td>Der Hund „bellt“.</td></tr>
            <tr><th scope="row">Mittelfeld (MF)</th><td>Alles, was sonst noch im Satz steht: Wer? Was? Wann? Wo? Wie?</td><td>Der Hund bellt „laut im Garten“.</td></tr>
            <tr><th scope="row">Rechte Satzklammer (RSK)</th><td>Der Rest vom Verb, zum Beispiel Partizipien oder Infinitive</td><td>Er hat „geschlafen“.</td></tr>
            <tr><th scope="row">Nachfeld (NF)</th><td>Zusatzinformationen nach dem Satzende</td><td>..., „weil er müde war“.</td></tr>
          </tbody>
        </table>
      </section>
      <div class="lt-intro">
        <section aria-labelledby="lern-tafel-field-beispiel"><h3 id="lern-tafel-field-beispiel">Beispiel im Modell</h3><p>Heute | hat | Mia ein spannendes Buch | gelesen.</p><ul class="lt-variants"><li><strong>Vorfeld:</strong> Heute</li><li><strong>Linke Satzklammer:</strong> hat</li><li><strong>Mittelfeld:</strong> Mia ein spannendes Buch</li><li><strong>Rechte Satzklammer:</strong> gelesen</li></ul></section>
        <section aria-labelledby="lern-tafel-field-erkennen"><h3 id="lern-tafel-field-erkennen">Merkmale</h3><ul class="lt-variants"><li>Im Hauptsatz steht das finite Verb meist in der linken Satzklammer.</li><li>Weitere Verbteile stehen oft in der rechten Satzklammer.</li><li>Das Vorfeld kann mit unterschiedlichen Satzgliedern besetzt werden.</li><li>Nebensätze haben eine andere Stellung als Hauptsätze.</li></ul></section>
      </div>
      <aside class="lt-takeaway" aria-labelledby="lern-tafel-field-merksatz"><h3 id="lern-tafel-field-merksatz">Merksatz:</h3><p>Das Feldermodell zeigt, wie Satzteile im deutschen Satz angeordnet sind.</p></aside>`

  };

  const printAction = `
    <div class="lern-tafel-actions">
      <button type="button" class="lern-tafel-print" data-lern-tafel-print>Merktafel drucken</button>
    </div>`;

  function render(id) {
    if (Object.hasOwn(editorial, id)) {
      return `
        <section class="lern-tafel-sheet lern-tafel-editorial" data-lern-tafel="${id}" aria-labelledby="lern-tafel-title">
          ${editorial[id]}
          ${printAction}
        </section>`;
    }
    if (!Object.hasOwn(tafeln, id)) return '';
    const tafel = tafeln[id];
    return `
      <section class="lern-tafel-sheet" data-lern-tafel="${id}" data-chapter="${tafel.chapter}" aria-labelledby="lern-tafel-title">
        <header class="lern-tafel-head">
          <p class="lern-tafel-kicker">${tafel.label}</p>
          <h2 id="lern-tafel-title" tabindex="-1">${tafel.title}</h2>
          <p class="lern-tafel-lead">${tafel.lead}</p>
        </header>
        ${tafel.body}
        <p class="lern-tafel-takeaway"><strong>Merksatz</strong> ${tafel.takeaway}</p>
        ${printAction}
      </section>`;
  }

  function focusHeading() {
    const heading = document.getElementById('lern-tafel-title');
    if (!heading) return false;
    heading.focus({ preventScroll: true });
    const topbar = document.querySelector('.topbar');
    const stickyOffset = getComputedStyle(topbar).position === 'sticky' ? topbar.offsetHeight : 0;
    const sheetTop = heading.closest('.lern-tafel-sheet').getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sheetTop - stickyOffset - 10, behavior: 'instant' });
    return true;
  }

  document.addEventListener('click', event => {
    if (event.target.closest('button[data-lern-tafel-print]')) window.print();
  });

  return { render, focusHeading };
})();
