<template>
  <article>
    <h1>Daten nutzen</h1>
    <p>
      Schnittstellen ermöglichen es, automatisiert auf Daten zuzugreifen.
      Das wollen wir mit open bydata unterstützen und bieten deshalb drei verschiedene Schnittstellen an
      – ohne Anmeldung oder Registrierung, frei für alle verfügbar.
      Wir freuen uns aber, wenn du uns sagst, für welche tollen Projekte du die Schnittstellen nutzt!
    </p>
    <p>
      Einen “Quick Start” zur Nutzung unserer Schnittstellen mit Python gibt es in diesem Jupyter Notebook.
    </p>

    <h2>Suchen über unsere Search-API</h2>
    <p>
      Diese API ermöglicht es, gezielt nach Datensätzen, Katalogen und Vokabularien zu suchen.
      Das ist vergleichbar mit der Suchfunktion auf der Webseite –
      das bietet sich also v.a. an, wenn noch nicht klar ist,
      welche Datensätze abgerufen werden sollen oder wenn ein Überblick benötigt wird.
    </p>
    <a href="/api/hub/search/">Zur Search-API</a>


    <h2>Komplexe Operationen über unsere Repo-API</h2>
    <p>
      Diese API ermöglicht keine direkte Suche, aber deutlich umfassendere Abfragen.
      So kann man Datensätze, Kataloge und Vokabulare abfragen.
      Wer Daten an uns liefert, kann über diese API auch die eigenen Datensätze,
      Distributionen, Kataloge bearbeiten bzw. löschen.
    </p>
    <a href="/api/hub/repo/">Zur Repo-API</a>

    <h2>Direkte Abfragen mit unserer SPARQL-API</h2>
    <p>
      Unsere Metadaten werden im Tripel-Format in einer Graphendatenbank abgespeichert.
      Wir haben eine Schnittstelle eingerichtet, mit der man diese Datenbasis direkt abfragen kann.
      So wie relationale Datenbanken mit SQL abgefragt werden,
      wird eine Graphendatenbank mit SPARQL angesprochen.
    </p>
    <a href="/sparql">Zur SPARQL-API</a>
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
  name: "Daten nutzen",
  metaInfo() {
    const title = "Daten nutzen";
    return {
      titleTemplate(chunk) {
        return title;
      },
    };
  }
}
</script>
