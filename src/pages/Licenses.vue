<template>
  <article>
    <h2>Welche Lizenzen sollen vergeben werden?</h2>
    <p>
      Der Grundsatz offener Daten liegt im Wort „offen“.
      Die Idee dahinter ist, dass solche Daten frei zur Verfügung gestellt werden und ebenso frei verarbeitet werden dürfen.
      Doch woran genau kann man erkennen, dass solche Daten wirklich offen sind und auch weiterverarbeitet werden dürfen?
    </p>

    <p>
      Die Antwort auf diese Fragen geben Lizenzen.
      Diese spielen eine entscheidende Rolle, um Rechtssicherheit im Zusammenhang mit offenen Daten zu gewährleisten.
      Im Kontext von offenen Daten gilt die Devise: Je offener, desto besser.
      Diese Offenheit schafft nicht nur für die Nutzer, sondern auch für die Bereitsteller selbst viele Vorteile.
      Aus diesem Grund ist es wichtig zu entscheiden, welche Lizenz vergeben werden kann und unter welchen Bedingungen dies möglich ist.
    </p>

    <div class="callout">
      <h4>Wann habe ich Rechte an Daten?</h4>
      <p>
        Sobald es eine „Schöpfungshöhe“ gibt, also geistige Leistung in Daten oder ein Werk geflossen sind,
        gilt Urheberrechtsschutz oder Leistungsschutzrecht. Bei einem Gemälde oder einem Song ist das eindeutig.
        Bei Daten, gerade aus dem staatlichen Umfeld, ist das oft weniger klar, denn:
        Reine Fakteninformationen unterliegen meist nicht diesem Schutz
        und sollten daher möglichst frei veröffentlicht werden.
      </p>
    </div>

    <p>
      Sobald das geklärt ist, kann man sich für die Art der Lizenz entscheiden.
      Hier gibt es verschiedene Möglichkeiten: Eine häufig verwendete Lizenzfamilie ist Creative Commons (CC).
      Innerhalb der CC-Lizenzen gibt es verschiedene Optionen, darunter:
    </p>

    <ul>
      <li>
        <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.de"><b>CC 0 „Creative Commons Zero“: </b></a>
        Diese Lizenz ermöglicht eine maximale Offenheit.
        Die Daten können frei genutzt, verändert und verbreitet werden, ohne Beschränkungen.
      </li>
      <li>
        <a href="https://creativecommons.org/licenses/by/4.0/deed.de"><b>CC BY „Creative Commons Namensnennung“: </b></a>
        Mit dieser Lizenz können die Daten frei genutzt werden, solange der Urheber genannt wird.
      </li>
      <li>
        <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de"><b>CC BY-SA „Creative Commons Namensnennung - Weitergabe unter gleichen Bedingungen“: </b></a>
        Diese Lizenz erlaubt die Nutzung, Veränderung und Verbreitung der Daten,
        jedoch müssen abgeleitete Werke unter denselben Bedingungen geteilt werden.
      </li>
    </ul>

    <p>
      Eine Alternative ist die Datenlizenz Deutschland,
      die explizit für die Verwendung in Deutschland entwickelt wurde,
      allerdings die Möglichkeit der Nutzung von CC in Deutschland nicht einschränkt.
      Auch hier gibt es verschiedene Optionen:
    </p>

    <ul>
      <li>
        <a href="https://www.govdata.de/dl-de/zero-2-0"><b>dl-zero-de „Datenlizenz Deutschland Zero“: </b></a>
        Diese Lizenz entspricht weitgehend der CC 0 und ermöglicht eine uneingeschränkte Nutzung der Daten.
      </li>
      <li>
        <a href="https://www.govdata.de/dl-de/by-2-0"><b>dl-by-de „Datenlizenz Deutschland Namensnennung“: </b></a>
        Ähnlich wie bei CC BY erfordert diese Lizenz die Namensnennung des Urhebers bei der Nutzung der Daten.
      </li>
    </ul>

    <p>
      Wichtig zu beachten ist auch, dass es verschiedene Versionen der Lizenzen gibt.
      Gegebenenfalls können sich diese untereinander unterscheiden,
      weswegen möglichst auf die aktuelle Version zurückgegriffen werden sollte.
    </p>

    <p>
      Zusammenfassend sind Lizenzen eine einfache Möglichkeit,
      um die Nutzungsrechte von offenen Daten abzuklären und deswegen möglichst frei gewählt werden.
      Je geschlossener die Lizenz gewählt wird, desto schwieriger kann es sein, die Daten zu verarbeiten,
      insbesondere für Anwendungen wie maschinelles Lernen.
      Wir empfehlen die Verwendung von entweder CC 0 oder CC BY, wo möglich,
      da diese Lizenzen international etabliert sind
      und eine größtmögliche Freiheit bei der Nachnutzung von Daten bieten.
    </p>

    <h3>Weitere Ressourcen / Quellen</h3>
    <ul>
      <li>
        <a href="https://creativecommons.org/licenses/?lang=de">Creative Commons - Mehr über Lizenzen</a>
      </li>
      <li>
        <a href="https://www.govdata.de/lizenzen">GovData - Datenlizenz Deutschland</a>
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
  name: "Licenses",
  metaInfo() {
    const title = "Welche Lizenzen sollen vergeben werden?";
    return {
      titleTemplate(chunk) {
        return title;
      },
    };
  }
}
</script>
