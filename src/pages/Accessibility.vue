<template>
    <div class="static-page container">
      <h1 class="bold-text title">Erklärung zur Barrierefreiheit</h1>
        <p>
          Die byte - Bayerische Agentur für Digitales GmbH (byte) legt großen Wert auf die barrierefreie Nutzbarkeit ihres Angebots für alle Bürgerinnen und Bürger sowie Nutzerinnen und Nutzer.
          Als öffentliche Stelle im Sinne der Richtlinie (EU) 2016/2102 sind wir bemüht,
          unsere Websites und mobilen Anwendungen zur Umsetzung der Richtlinie
          (EU) 2016/2102 barrierefrei zugänglich zu machen. <br>
          Rechtsgrundlage für die barrierefreie Gestaltung ist die Bayerische E-Government-Verordnung (BayEGovV). <br>
          Diese Erklärung zur Barrierefreiheit gilt für den Internetauftritt unter <a href="https://opendata.bayern/">https://opendata.bayern</a>.
        </p>

        <section>
            <h4 class="bold-text">Erstellung dieser Erklärung zur Barrierefreiheit</h4><br>
            <p>
              Diese Erklärung wurde am 27.04.2023 erstellt. <br><br>
              Diese Internetseite wurde vom Open User Lab des
              Fraunhofer-Instituts für offene Kommunikationssysteme
              nach der Methode des BITV-Tests getestet/überprüft.
              Geprüft wurden die Kriterien nach BITV 2.0 sowie
              EN 301549 sowie WCAG 2.2. Erforderliche Anpassungen
              an der Webseite werden im Rahmen der laufenden
              Weiterentwicklungen vorgenommen.
            </p>
          </section>

          <section>
            <h4 class="bold-text">Stand der Vereinbarkeit mit den Anforderungen</h4><br>
            <p>
              Diese Website ist wegen der folgenden Unvereinbarkeiten teilweise mit WCAG Level A vereinbar.
            </p>
          </section>

          <section>
            <h4 class="bold-text">Nicht barrierefreie Inhalte</h4><br>
            <ul>
              <li>Auf mehreren Seiten sind HTML-Syntax-Fehler vorhanden</li>
              <li>Auf der Detailseite fehlt die logische Verknüpfung von Metadatentitel und Metadateninhalt</li>
              <li>Die Startseite hat keinen individuellen Dokumenttitel</li>
            </ul>
          </section>

          <section>
            <h4 class="bold-text">Barrieren melden sowie Informationen zur Barrierefreiheit dieser Website</h4><br>
            <p>
              Sie möchten uns bestehende Barrieren mitteilen oder Informationen zur Umsetzung der Barrierefreiheit erfragen?
              Für Ihr Feedback sowie alle weiteren Informationen sprechen Sie unsere verantwortlichen Kontaktpersonen unter <a href="mailto:kontakt@byte.bayern">kontakt@byte.bayern</a>  an.
            </p>
          </section>

          <section>
            <h4 class="bold-text">Ansprechpartner für die barrierefreie Zugänglichkeit ist:</h4><br>
            <p>
              byte - Bayerische Agentur für Digitales GmbH <br>
              Oskar-von-Miller-Ring 35 <br>
              80333 München <br>
              Telefon: 0162 / 2019793 <br>
              E-Mail: <a href="mailto:kontakt@byte.bayern">kontakt@byte.bayern</a> <br>

            </p>
          </section>

          <section>
            <h4 class="bold-text">Durchsetzungsverfahren</h4><br>
            <p>
              Im Rahmen eines Durchsetzungsverfahrens haben Sie die Möglichkeit, online einen Antrag auf Prüfung der Einhaltung der Anforderungen an die Barrierefreiheit zu stellen.
            </p>
            <p>
              Antrag auf Prüfung der Anforderungen an die Barrierefreiheit gem. § 3 BayEGovV können Sie <a href="https://formularserver.bayern.de/intelliform/forms/rzsued/ldbv/ldbv/anforderungen_barrierefreiheit/index"><u>hier</u></a> stellen.</p>
            <p>
              Kontaktdaten der Durchsetzungsstelle: <br>
              Landesamt für Digitalisierung, Breitband und Vermessung <br>
              IT-Dienstleistungszentrum des Freistaats Bayern <br>
              Durchsetzungs- und Überwachungsstelle für barrierefreie Informationstechnik <br>
              St.-Martin-Straße 47 <br>
              81541 München <br>
              E-Mail: <a href="mailto:bitv@bayern.de">bitv@bayern.de</a><br>
              <a href="https://www.ldbv.bayern.de/digitalisierung/bitv.html">https://www.ldbv.bayern.de/digitalisierung/bitv.html</a><br>
            </p>
          </section>

          <section>
            <h4 class="bold-text">Schlichtungsverfahren</h4><br>
            <p>
              Wenn auch nach Ihrem Feedback an den oben genannten Kontakt keine zufriedenstellende Lösung gefunden wurde, können Sie sich an die Schlichtungsstelle nach § 16 Behindertengleichstellungsgesetz (BGG) wenden. Die Schlichtungsstelle BGG hat die Aufgabe, bei Konflikten zum Thema Barrierefreiheit zwischen Menschen mit Behinderungen und öffentlichen Stellen des Bundes eine außergerichtliche Streitbeilegung zu unterstützen. Das Schlichtungsverfahren ist kostenlos. Es muss kein Rechtsbeistand eingeschaltet werden. Weitere Informationen zum Schlichtungsverfahren und den Möglichkeiten der Antragstellung erhalten Sie unter: <a href="https://www.schlichtungsstelle-bgg.de/">www.schlichtungsstelle-bgg.de</a>.
            </p>
            <p>
              Direkt kontaktieren können Sie die Schlichtungsstelle BGG unter <a href="mailto:info@schlichtungsstelle-bgg.de">info@schlichtungsstelle-bgg.de</a>.
            </p>
          </section>
    </div>
  </template>

  <script>
  export default {
    name: "Accessibility",
    metaInfo() {
      const title = "Barrierefreiheit - Open Data Bayern";
      return {
        titleTemplate(chunk) {
          return  title;
        },
      };
    },
  }
  </script>

  <style scoped>
    @import "../styles/static_pages.scss";

  </style>
