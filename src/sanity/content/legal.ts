import type { LegalContent } from "./types";

export const legal: Record<"impressum" | "datenschutz", LegalContent> = {
  impressum: {
    title: "Impressum",
    intro: "FAHRGASSE 18 Nachhaltigkeitsgesellschaft mbh – GFin Anja Spiegel",
    sections: [
      {
        _type: "legalSection",
        _key: "company",
        title: "FAHRGASSE 18",
        body: [
          {
            _type: "block", _key: "k4", style: "address",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Fahrgasse 18" },
              { _type: "span", _key: "k2", marks: [], text: "\n" },
              { _type: "span", _key: "k3", marks: [], text: "63303 Dreieich-Dreieichenhain" },
            ],
          },
          {
            _type: "block", _key: "k16", style: "normal",
            markDefs: [{"_type":"link","_key":"k6","href":"tel:+4961039883740","newTab":false},{"_type":"link","_key":"k10","href":"tel:+491632831501","newTab":false},{"_type":"link","_key":"k14","href":"mailto:info@fahrgasse18.de","newTab":false}],
            children: [
              { _type: "span", _key: "k5", marks: [], text: "Telefon: " },
              { _type: "span", _key: "k7", marks: ["k6"], text: "06103-9883740" },
              { _type: "span", _key: "k8", marks: [], text: "\n" },
              { _type: "span", _key: "k9", marks: [], text: " Mobil: " },
              { _type: "span", _key: "k11", marks: ["k10"], text: "0163-2831501" },
              { _type: "span", _key: "k12", marks: [], text: "\n" },
              { _type: "span", _key: "k13", marks: [], text: " E-Mail: " },
              { _type: "span", _key: "k15", marks: ["k14"], text: "info@fahrgasse18.de" },
            ],
          },
          {
            _type: "block", _key: "k18", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k17", marks: [], text: "USt-IdNr.: DE344391688" },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "hours",
        title: "Öffnungszeiten",
        body: [
          {
            _type: "block", _key: "k3", style: "hours",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Donnerstag–Freitag  10–13 Uhr / 15–18 Uhr" },
              { _type: "span", _key: "k2", marks: [], text: "\nSamstag  10–16 Uhr" },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "credits",
        title: "Bildnachweis & Copyright",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Eigene Aufnahmen von Julia Spiegel und Alexander zur Nieden sowie freigegebene Bilder der Hersteller." },
            ],
          },
          {
            _type: "block", _key: "k6", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k3", marks: ["strong"], text: "© 2022" },
              { _type: "span", _key: "k4", marks: [], text: "\n" },
              { _type: "span", _key: "k5", marks: [], text: "Alle auf dieser Webseite vorhandenen Bilder, Grafiken, Texte und andere Inhalte unterliegen dem Copyright beziehungsweise sind urheberrechtlich geschützt. Die Verwendung ist nicht gestattet." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "production",
        title: "Konzeption & Betrieb",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Webdesign: Sabocon GmbH" },
            ],
          },
        ],
      },
    ],
  },
  datenschutz: {
    title: "Datenschutzerklärung",
    intro: "Hier erfahren Sie, welche personenbezogenen Daten beim Besuch unserer Website verarbeitet werden und welche Rechte Sie haben.",
    updated: "Stand: November 2026",
    sections: [
      {
        _type: "legalSection",
        _key: "verantwortliche",
        title: "Verantwortliche Stelle",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:" },
            ],
          },
          {
            _type: "block", _key: "k10", style: "address",
            markDefs: [],
            children: [
              { _type: "span", _key: "k3", marks: [], text: "FAHRGASSE 18 Nachhaltigkeitsgesellschaft mbh" },
              { _type: "span", _key: "k4", marks: [], text: "\n" },
              { _type: "span", _key: "k5", marks: [], text: " GFin Anja Spiegel" },
              { _type: "span", _key: "k6", marks: [], text: "\n" },
              { _type: "span", _key: "k7", marks: [], text: " Fahrgasse 18" },
              { _type: "span", _key: "k8", marks: [], text: "\n" },
              { _type: "span", _key: "k9", marks: [], text: " 63303 Dreieich-Dreieichenhain" },
            ],
          },
          {
            _type: "block", _key: "k18", style: "normal",
            markDefs: [{"_type":"link","_key":"k12","href":"tel:+4961039883740","newTab":false},{"_type":"link","_key":"k16","href":"mailto:info@fahrgasse18.de","newTab":false}],
            children: [
              { _type: "span", _key: "k11", marks: [], text: "Telefon: " },
              { _type: "span", _key: "k13", marks: ["k12"], text: "06103-9883740" },
              { _type: "span", _key: "k14", marks: [], text: "\n" },
              { _type: "span", _key: "k15", marks: [], text: " E-Mail: " },
              { _type: "span", _key: "k17", marks: ["k16"], text: "info@fahrgasse18.de" },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "hosting",
        title: "Hosting und Serverprotokolle",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Diese Website wird über Vercel Inc. bereitgestellt. Wenn Sie die Website aufrufen, verarbeitet Vercel technische Verbindungsdaten, die für die Auslieferung, Stabilität und Sicherheit erforderlich sind. Dazu können insbesondere Ihre IP-Adresse, Zeitpunkt und Ziel des Aufrufs, Referrer sowie Angaben zu Browser, Betriebssystem und Gerät gehören." },
            ],
          },
          {
            _type: "block", _key: "k4", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k3", marks: [], text: "Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einem sicheren und zuverlässigen Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO). Die konkrete Speicherung technischer Protokolle richtet sich nach den Vercel-Einstellungen und den für unser Projekt geltenden Vertragsbedingungen." },
            ],
          },
          {
            _type: "block", _key: "k12", style: "normal",
            markDefs: [{"_type":"link","_key":"k6","href":"https://vercel.com/legal/privacy-notice","newTab":true},{"_type":"link","_key":"k9","href":"https://vercel.com/legal/dpa","newTab":true}],
            children: [
              { _type: "span", _key: "k5", marks: [], text: "Vercel betreibt eine globale Infrastruktur; eine Verarbeitung außerhalb der EU/des EWR kann daher nicht ausgeschlossen werden. Welche Übermittlungsgrundlagen und Schutzmaßnahmen für unser Projekt gelten, ergibt sich aus den jeweils geltenden Vereinbarungen. Weitere Informationen finden Sie in der " },
              { _type: "span", _key: "k7", marks: ["k6"], text: "Vercel-Datenschutzerklärung" },
              { _type: "span", _key: "k8", marks: [], text: " und im " },
              { _type: "span", _key: "k10", marks: ["k9"], text: "Vercel Data Processing Addendum" },
              { _type: "span", _key: "k11", marks: [], text: "." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "analytics",
        title: "Vercel Web Analytics",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Wir verwenden Vercel Web Analytics, um die Nutzung unserer Website in zusammengefasster Form auszuwerten und unser Angebot zu verbessern. Dabei können insbesondere aufgerufene Seiten und URLs, Referrer, Zeitpunkt des Aufrufs, grobe Standortdaten sowie Browser-, Betriebssystem- und Gerätetyp verarbeitet werden. Wir senden keine eigenen Analytics-Ereignisse." },
            ],
          },
          {
            _type: "block", _key: "k4", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k3", marks: [], text: "Vercel Analytics setzt nach Angaben des Anbieters keine Cookies ein. Zur Bildung einer kurzlebigen Besucherkennung wird ein Hash aus der eingehenden Anfrage gebildet; dieser wird nach 24 Stunden verworfen. Vercel beschreibt die Auswertung als anonymisiert und aggregiert. Rechtsgrundlage ist unser berechtigtes Interesse an der nutzungsbezogenen Verbesserung der Website (Art. 6 Abs. 1 lit. f DSGVO)." },
            ],
          },
          {
            _type: "block", _key: "k9", style: "normal",
            markDefs: [{"_type":"link","_key":"k6","href":"https://vercel.com/docs/analytics/privacy-policy","newTab":true}],
            children: [
              { _type: "span", _key: "k5", marks: [], text: "Mehr dazu erfahren Sie in den " },
              { _type: "span", _key: "k7", marks: ["k6"], text: "Datenschutzinformationen zu Vercel Web Analytics" },
              { _type: "span", _key: "k8", marks: [], text: "." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "fonts",
        title: "Adobe Fonts",
        body: [
          {
            _type: "block", _key: "k4", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Für die einheitliche Darstellung der Schriftarten laden wir Adobe Fonts. Dabei stellt Ihr Browser eine Verbindung zu Servern von Adobe her, insbesondere zu " },
              { _type: "span", _key: "k2", marks: ["code"], text: "use.typekit.net" },
              { _type: "span", _key: "k3", marks: [], text: ". Adobe erhält dabei die IP-Adresse, um die Schriftdateien auszuliefern, sowie technische Angaben zum verwendeten Webfont-Projekt und zur aufrufenden Website." },
            ],
          },
          {
            _type: "block", _key: "k6", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k5", marks: [], text: "Adobe gibt an, die IP-Adresse für die Fontauslieferung zu empfangen, aber nicht zu speichern. Für die Auslieferung von Webfonts setzt Adobe nach eigenen Angaben keine Cookies. Rechtsgrundlage ist unser berechtigtes Interesse an einer ansprechenden und einheitlichen Darstellung unseres Internetauftritts (Art. 6 Abs. 1 lit. f DSGVO)." },
            ],
          },
          {
            _type: "block", _key: "k11", style: "normal",
            markDefs: [{"_type":"link","_key":"k8","href":"https://www.adobe.com/privacy/policies/adobe-fonts.html","newTab":true}],
            children: [
              { _type: "span", _key: "k7", marks: [], text: "Weitere Informationen: " },
              { _type: "span", _key: "k9", marks: ["k8"], text: "Datenschutzinformationen zu Adobe Fonts" },
              { _type: "span", _key: "k10", marks: [], text: "." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "maps",
        title: "OpenStreetMap",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Auf unserer Kontaktseite binden wir eine Karte von OpenStreetMap ein. Beim Aufruf der Kontaktseite wird die Karte von Servern der OpenStreetMap Foundation (OSMF) geladen. Dabei wird eine direkte Verbindung zwischen Ihrem Browser und OSMF hergestellt. Übermittelt werden können insbesondere IP-Adresse, Browser- und Geräteinformationen, Betriebssystem, Referrer sowie Zeitpunkt und aufgerufener Karteninhalt." },
            ],
          },
          {
            _type: "block", _key: "k7", style: "normal",
            markDefs: [{"_type":"link","_key":"k4","href":"https://osmfoundation.org/wiki/Privacy_Policy","newTab":true}],
            children: [
              { _type: "span", _key: "k3", marks: [], text: "Die Einbindung dient dazu, unseren Standort zu zeigen und die Anfahrt zu erleichtern. Rechtsgrundlage ist unser berechtigtes Interesse an einer hilfreichen Darstellung unseres Ladenstandorts (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen finden Sie in der " },
              { _type: "span", _key: "k5", marks: ["k4"], text: "Datenschutzerklärung der OpenStreetMap Foundation" },
              { _type: "span", _key: "k6", marks: [], text: "." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "kontakt",
        title: "Kontaktaufnahme",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Auf dieser Website gibt es kein Kontaktformular. Wenn Sie uns telefonisch oder per E-Mail kontaktieren, verarbeiten wir die von Ihnen mitgeteilten Angaben, um Ihre Anfrage zu bearbeiten und gegebenenfalls Anschlussfragen zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um vorvertragliche Anliegen geht, ansonsten unser berechtigtes Interesse an der Beantwortung Ihrer Nachricht (Art. 6 Abs. 1 lit. f DSGVO)." },
            ],
          },
          {
            _type: "block", _key: "k4", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k3", marks: [], text: "Wir löschen die Angaben, sobald Ihre Anfrage abschließend bearbeitet ist, sofern keine gesetzlichen Aufbewahrungspflichten bestehen und keine weitere Speicherung zur Wahrung unserer Rechte erforderlich ist. Die E-Mail-Übertragung erfolgt über die von Ihnen verwendeten E-Mail-Anbieter." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "cookies",
        title: "Cookies und externe Dienste",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Wir setzen auf dieser Website keine eigenen Werbe- oder Marketing-Cookies ein. Vercel Web Analytics und Adobe Fonts verwenden nach den oben verlinkten Anbieterinformationen keine Cookies für die beschriebenen Funktionen. Die OpenStreetMap-Karte wird als externer Inhalt geladen; dabei gelten zusätzlich die Datenschutzinformationen der OpenStreetMap Foundation." },
            ],
          },
        ],
      },
      {
        _type: "legalSection",
        _key: "rechte",
        title: "Ihre Rechte",
        body: [
          {
            _type: "block", _key: "k2", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k1", marks: [], text: "Sie haben im Rahmen der gesetzlichen Voraussetzungen das Recht auf Auskunft über Ihre personenbezogenen Daten sowie auf Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Soweit wir Daten auf Grundlage berechtigter Interessen verarbeiten, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, Widerspruch einlegen. Wenn eine Verarbeitung ausnahmsweise auf Ihrer Einwilligung beruht, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen." },
            ],
          },
          {
            _type: "block", _key: "k10", style: "normal",
            markDefs: [{"_type":"link","_key":"k4","href":"mailto:info@fahrgasse18.de","newTab":false},{"_type":"link","_key":"k7","href":"https://datenschutz.hessen.de/service/beschwerde-uebermitteln","newTab":true}],
            children: [
              { _type: "span", _key: "k3", marks: [], text: "Zur Ausübung Ihrer Rechte genügt eine Nachricht an " },
              { _type: "span", _key: "k5", marks: ["k4"], text: "info@fahrgasse18.de" },
              { _type: "span", _key: "k6", marks: [], text: ". Außerdem haben Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren. Für Hessen ist dies der " },
              { _type: "span", _key: "k8", marks: ["k7"], text: "Hessische Beauftragte für Datenschutz und Informationsfreiheit" },
              { _type: "span", _key: "k9", marks: [], text: "." },
            ],
          },
          {
            _type: "block", _key: "k12", style: "normal",
            markDefs: [],
            children: [
              { _type: "span", _key: "k11", marks: [], text: "Eine automatisierte Entscheidungsfindung einschließlich Profiling findet auf dieser Website nicht statt." },
            ],
          },
        ],
      },
    ],
  },
};
