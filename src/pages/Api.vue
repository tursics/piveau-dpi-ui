<template>
  <article class="by-static-info-page">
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
