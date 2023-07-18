<template>
  <article>
    <h2>Wie können Datensätze und deren Beschreibung technisch veröffentlicht werden?</h2>
    <p>
      Um offene Daten bereitzustellen, ist es zunächst notwendig, geeignete Datensätze zu identifizieren,
      sowie diese lizenztechnisch abzuklären. Wie sehen nun die technischen Schritte aus,
      um die Daten an Open Data Bayern anzubinden?
    </p>
    <p>
      Zunächst ist es wichtig, dass auf Open Data Bayern der eigentliche Datensatz mithilfe
      von „Metadaten“ beschrieben wird. Diese geben wertvolle Informationen über Inhalt und
      des Datensatzes und sind notwendig, damit dieser auf der Plattform korrekt angezeigt wird
      und richtig verwendet werden kann. Dazu zählen zum Beispiel Felder wie der Autor,
      das Dateiformat oder die gewählte Lizenz.
      Optional können auch weitere Felder bereitgestellt werden,
      wie etwa die Aktualität der Daten oder ein dazugehöriger Standort.
    </p>
    <p>
      Es gibt verschiedene Standards, die für solche Metadaten verwendet werden.
      Auf Open Data Bayern und meistens in Deutschland wird der Metadatenstandard DCAT-AP.de verwendet.
      Dieser definiert eine standardisierte Struktur und Elemente für die Beschreibung von Metadaten.
      Man unterscheidet zwischen Pflichtfelder, die bei einem Datensatz zwingend angegeben werden müssen,
      zwischen empfohlenen Feldern, die für eine optimale Nutzung angegeben werden sollten,
      und optionalen Felder, die freiwillig angegeben werden können.
      Beispiele für Pflichtfelder sind die gewählte Lizenz und der Herausgeber.
      Der Einsatz des DCAT-AP.de-Standards erleichtert die Interoperabilität zwischen
      verschiedenen Datenkatalogen und fördert die einheitliche Veröffentlichung von Metadaten in Deutschland.
      Unten verlinkt ist die Dokumentation von DCAT-AP.de, in dem die einzelnen Felder gesondert dokumentiert sind.
    </p>
    <p>
      Für die Anbindung von Datensätzen an Open Data Bayern (ODB) gibt es zwei verschiedene Möglichkeiten.
      Eine Option ist es, den Datensatz manuell direkt im ODB-Portal anzulegen.
      Dabei werden die Metadaten selbstständig ausgefüllt, was bedeutet,
      dass die auszufüllenden Felder automatisch in DCAP-AP.de vorgegeben werden.
      Gleichzeitig ist es bei dieser Methode aber auch wichtig, die Informationen aktuell zu halten,
      weswegen sie eine gewisse Pflege und regelmäßige Aktualisierung der Metadaten erfordert.
    </p>
    <p>
      Alternativ kann die Anbindung der Datensätze automatisch erfolgen.
      Hierbei wird eine Schnittstelle (API) genutzt. Dies ist oft der Fall,
      wenn ein bestehendes Datensystem verwendet wird, die den Export im DCAT-AP.de-Format ermöglicht.
      Dadurch kann man einfach Daten direkt an Open Data Bayern anbinden, sowie diese stets aktuell halten,
      sobald eine Änderung erfolgt.
      Die technische Spezifikation der API von Open Data Bayern ist ebenfalls unten verlinkt.
    </p>
    <p>
      Was auf den ersten Blick schwer erscheinen kann, ist oft weniger kompliziert, als es aussieht.
      Aus diesem Grund bieten wir auch ein Beratungsangebot,
      um Sie bei der technischen Anbindung der Daten an Open Data Bayern zu unterstützen.
      So können Fragen zur Datenstruktur, Dateiformaten,
      Schnittstellen oder zur Integration mit bestehenden Systemen geklärt werden.
      Das Beratungsangebot hilft dabei, mögliche technische Hürden zu überwinden und sicherzustellen,
      dass die Veröffentlichung der Daten in einer geeigneten technischen Form erfolgt,
      um einen reibungslosen Zugriff und eine optimale Nutzbarkeit zu gewährleisten.
      Kommen Sie gerne auf uns zu!
    </p>
    <h3>Weitere Ressourcen / Quellen</h3>
    <ul>
      <li>
        <a href="https://www.dcat-ap.de/def/">Dokumentation von DCAT-AP.de</a>
      </li>
      <li>
        <a href="/api/hub/search/">Link zu unserer Schnittstelle (API)</a>
      </li>
    </ul>
  </article>
</template>

<style lang="scss" scoped>
article {
  display: flex;
  justify-content: center;
  flex-direction: column;
  max-width: 624px;
  margin-top: 0 !important;
  margin-bottom: 160px !important;
  padding: 0 !important;
  margin-left: auto;
  margin-right: auto;
}

h2 {
  margin-top: 160px;
  margin-bottom: 80px;
  font-size: 42px;
  color: var(--bayern);
}

h3 {
  margin-top: 96px;
}

h4 {
  margin-top: 24px;
}

img {
  margin: 96px auto;
  width: 100%;
  height: auto;
}

img + h2,
img + h3,
img + h4,
figure + h2,
figure + h3,
figure + h4 {
  margin-top: 0;
}

figure {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 96px;
  margin-bottom: 96px;
}

figure img {
  margin: 0;
  margin-bottom: 16px;
}

figure figcaption {
  margin-left: auto;
  margin-right: auto;
}

p {
  margin-top: 16px;
}

.callout {
  position: relative;
  left: -32px;
  width: calc(100% + 64px);
  margin-top: 56px;
  padding: 32px;
  background-color: #f3fbff;
}

.callout + p,
.callout + ul {
  margin-top: 56px;
}


@media screen and (max-width: 784px) {
  article {
    margin-left: 80px;
    margin-right: 80px;
  }
}

@media screen and (max-width: 576px) {
  article {
    margin-bottom: 80px !important;
  }
  h2 {
    margin-top: 80px;
  }
}
</style >

<script>
export default {
  name: "Metadata",
  metaInfo() {
    const title = "Wie können Datensätze und deren Beschreibung technisch veröffentlicht werden?";
    return {
      titleTemplate(chunk) {
        return title;
      },
    };
  }
}
</script>
