const manufacturers=[
 {
  "name": "Festool TS 55 F",
  "brand": "Festool",
  "note": "D 27/36 mm · Anschlussangabe. Passfläche des jeweiligen Stutzens prüfen.",
  "source": "https://www.festool.de/-/media/tts/fcp/press/2021/ts_tsc/festool_tsc55_ts55_0521_de.pdf#page=3"
 },
 {
  "name": "Festool TSC 55 K",
  "brand": "Festool",
  "note": "D 27/36 mm · Anschlussangabe. Passfläche des jeweiligen Stutzens prüfen.",
  "source": "https://www.festool.de/-/media/tts/fcp/press/2021/ts_tsc/festool_tsc55_ts55_0521_de.pdf#page=3"
 },
 {
  "name": "Festool OF 1010 R",
  "brand": "Festool",
  "note": "D 27/36 mm · Anschlussangabe. Passfläche des jeweiligen Stutzens prüfen.",
  "source": "https://www.festool.de/-/media/tts/fcp/press/2024/of-1010-r/festool-of1010r_0224_de.pdf#page=3"
 },
 {
  "name": "Festool OF 1400 EBQ-Plus-Box",
  "brand": "Festool",
  "note": "D 27/36 mm · Anschlussangabe. Passfläche des jeweiligen Stutzens prüfen.",
  "source": "https://www.festool.de/produkte/fraesen/oberfraesen/578953---of-1400-ebq-plus-box"
 },
 {
  "name": "Bosch GTS 635-216",
  "brand": "Bosch",
  "note": "Direktanschluss mit Click & Clean. Verriegelung separat prüfen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GTS 18V-216",
  "brand": "Bosch",
  "note": "Direktanschluss mit Click & Clean. Verriegelung separat prüfen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-57-2",
  "brand": "Bosch",
  "note": "Direktanschluss mit Click & Clean. Verriegelung separat prüfen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-57-2 L",
  "brand": "Bosch",
  "note": "Direktanschluss mit Click & Clean. Verriegelung separat prüfen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-70 L",
  "brand": "Bosch",
  "note": "Direktanschluss mit Click & Clean. Verriegelung separat prüfen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GTS 10 XC",
  "brand": "Bosch",
  "note": "Direktanschluss ohne Click & Clean laut Bosch-Tabelle.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GTS 10 J",
  "brand": "Bosch",
  "note": "Direktanschluss ohne Click & Clean laut Bosch-Tabelle.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-68 C",
  "brand": "Bosch",
  "note": "Direktanschluss ohne Click & Clean laut Bosch-Tabelle.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-68 GC",
  "brand": "Bosch",
  "note": "Direktanschluss ohne Click & Clean laut Bosch-Tabelle.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKT 18V-52 GC",
  "brand": "Bosch",
  "note": "Direktanschluss ohne Click & Clean laut Bosch-Tabelle.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKT 55 GCE",
  "brand": "Bosch",
  "note": "Direktanschluss ohne Click & Clean laut Bosch-Tabelle.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-57",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18 V-LI",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 18V-57 G",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 190",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 55+ G",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 55+ GCE",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 65",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 65 G",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 65 GCE",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 85",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Bosch GKS 85 G",
  "brand": "Bosch",
  "note": "Mitgelieferter Absaugadapter. Am montierten Adapter messen.",
  "source": "https://www.bosch-professional.com/de/media/service_relaunch/downloads/kataloge/2024_gewerkebroschuere/staubschutz_broschuere_de_2024_lq.pdf#page=33"
 },
 {
  "name": "Metabo KGS 216 M · 19260000",
  "brand": "Metabo",
  "note": "Baugruppe Späneabsaugung 316075450. Ausführung prüfen.",
  "source": "https://www.metabo-service.com/cs/spare-parts/variant-pdf/19260000#page=4"
 },
 {
  "name": "Metabo DSE 300",
  "brand": "Metabo",
  "note": "Absaugstutzen 624994000.",
  "source": "https://www.metabo.com/t3/fileadmin/metabo/de/070_aktuell/02_kataloge_logos/2018_19_Metabo_Katalog_2018_DE.pdf#page=179"
 },
 {
  "name": "Metabo DSE 300 Intec",
  "brand": "Metabo",
  "note": "Absaugstutzen 624994000.",
  "source": "https://www.metabo.com/t3/fileadmin/metabo/de/070_aktuell/02_kataloge_logos/2018_19_Metabo_Katalog_2018_DE.pdf#page=179"
 },
 {
  "name": "Metabo DSE 280 Intec",
  "brand": "Metabo",
  "note": "Absaugstutzen 624994000.",
  "source": "https://www.metabo.com/t3/fileadmin/metabo/de/070_aktuell/02_kataloge_logos/2018_19_Metabo_Katalog_2018_DE.pdf#page=179"
 },
 {
  "name": "Metabo DH 330",
  "brand": "Metabo",
  "note": "Getrennte Anschlussflächen laut Anleitung. Einstecktiefe und erforderlichen Querschnitt prüfen.",
  "source": "https://www.kamody.cz/soubory/relatedfile/DE-0200033000-Metabo_manual.pdf#page=14",
  "i": 64,
  "o": 102
 },
 {
  "name": "Metabo 631938000 · Schlauch",
  "brand": "Metabo",
  "note": "Maße des Gummianschlussstücks auf der Werkzeugseite.",
  "source": "https://www.metabo.com/t3/fileadmin/metabo/de/070_aktuell/02_kataloge_logos/2021_Zubehoerkatalog.pdf#page=116",
  "i": 30,
  "o": 35
 },
 {
  "name": "SKIL SPT88",
  "brand": "SKIL",
  "note": "Direkt für 35-mm-Schlauchende. Über Winkelstück für 2½-Zoll-Schlauch. US-Ausführung.",
  "source": "https://www.skil.com/media/productattach/1/9/19-0228_skilsaw_spt88_miter_saw_manual_na_en_fr_sp_v2.pdf#page=35"
 },
 {
  "name": "SKIL SPTH77M",
  "brand": "SKIL",
  "note": "Schlauchadapter für 35 mm, 1⅞ oder 2½ Zoll. US-Ausführung.",
  "source": "https://www.skil.com/media/productattach/2/0/2019-0717_spth77m_circular_saw_manual_en_fr_sp_2_columns.pdf#page=15"
 },
 {
  "name": "SKIL TS6307-00",
  "brand": "SKIL",
  "note": "Absaugwinkel am Sägetisch. US-Ausführung.",
  "source": "https://www.skil.com/products/15-amp-10inch-table-saw-ts6307-00"
 },
 {
  "name": "Einhell TE-MS 254 T",
  "brand": "Einhell",
  "note": "Absauganschluss Ø 36 mm. Innen- oder Außenbezug am Gerät prüfen.",
  "source": "https://www.einhell.de/p/4300341-te-ms-254-t/"
 },
 {
  "name": "Einhell TE-MS 216 T",
  "brand": "Einhell",
  "note": "Absauganschluss Ø 36 mm. Innen- oder Außenbezug am Gerät prüfen.",
  "source": "https://www.einhell.de/p/4300335-te-ms-216-t/"
 },
 {
  "name": "Einhell TP-PS 18/165 Li BL",
  "brand": "Einhell",
  "note": "Absauganschluss Ø 36 mm. Innen- oder Außenbezug am Gerät prüfen.",
  "source": "https://www.einhell.de/p/4331400-tp-ps-18-165-li-bl-solo/"
 },
 {
  "name": "Einhell TC-JS 80/1 Kit",
  "brand": "Einhell",
  "note": "Absauganschluss Ø 36 mm. Innen- oder Außenbezug am Gerät prüfen.",
  "source": "https://www.einhell.de/p/4321157-tc-js-80-1-kit/"
 },
 {
  "name": "Einhell TC-CS 89",
  "brand": "Einhell",
  "note": "Absauganschluss Ø 36 mm. Innen- oder Außenbezug am Gerät prüfen.",
  "source": "https://www.einhell.de/p/4331030"
 },
 {
  "name": "Einhell TP-CS 18/165 Li BL",
  "brand": "Einhell",
  "note": "Absauganschluss Ø 36 mm. Innen- oder Außenbezug am Gerät prüfen.",
  "source": "https://www.einhell.de/p/4331225-tp-cs-18-165-li-bl-solo/"
 },
 {
  "name": "DeWalt DWE7492-QS",
  "brand": "DeWalt",
  "note": "AirLock-kompatible Absaugung. Anschlussposition prüfen.",
  "source": "https://www.dewalt.de/de-de/produkt/dwe7492-qs/leistungsstarke-250-mm-tischkreissage"
 },
 {
  "name": "DeWalt DCS570NT-XJ",
  "brand": "DeWalt",
  "note": "AirLock-Adapter. Rastkontur wird nicht erzeugt.",
  "source": "https://www.dewalt.de/de-de/produkt/dcs570nt-xj/18-volt-akku-handkreissage-burstenlos-fur-akku-plus"
 },
 {
  "name": "DeWalt DCS572NT-XJ",
  "brand": "DeWalt",
  "note": "AirLock-Adapter. Rastkontur wird nicht erzeugt.",
  "source": "https://www.dewalt.de/de-de/produkt/dcs572nt-xj/18-volt-akku-handkreissage-basisversion"
 },
 {
  "name": "DeWalt DCS565NT-XJ",
  "brand": "DeWalt",
  "note": "AirLock-Adapter. Rastkontur wird nicht erzeugt.",
  "source": "https://www.dewalt.de/de-de/produkt/dcs565nt-xj/18v-xr-akku-handkreissage-55-mm-burstenlos-basisversion"
 },
 {
  "name": "DeWalt DCS573NT-XJ",
  "brand": "DeWalt",
  "note": "AirLock-Adapter. Rastkontur wird nicht erzeugt.",
  "source": "https://www.dewalt.de/de-de/produkt/dcs573nt-xj/18-volt-akku-handkreissage-190mm-burstenlos-basisversion"
 },
 {
  "name": "Mirka DEROS",
  "brand": "Mirka",
  "note": "Baureihe · Soft Connector für Ø 27 mm Schlauch. Keine Aussage über den Stutzen-Ø.",
  "source": "https://www.mirka.com/en/p/Soft-Connector-27-/"
 },
 {
  "name": "Mirka DEOS",
  "brand": "Mirka",
  "note": "Baureihe · Soft Connector für Ø 27 mm Schlauch. Keine Aussage über den Stutzen-Ø.",
  "source": "https://www.mirka.com/en/p/Soft-Connector-27-/"
 },
 {
  "name": "Mirka LEROS",
  "brand": "Mirka",
  "note": "Baureihe · Soft Connector für Ø 27 mm Schlauch. Keine Aussage über den Stutzen-Ø.",
  "source": "https://www.mirka.com/en/p/Soft-Connector-27-/"
 },
 {
  "name": "Mirka PROS",
  "brand": "Mirka",
  "note": "Baureihe · Soft Connector für Ø 27 mm Schlauch. Keine Aussage über den Stutzen-Ø.",
  "source": "https://www.mirka.com/en/p/Soft-Connector-27-/"
 },
 {
  "name": "Mirka DEROS II 650 CH",
  "brand": "Mirka",
  "note": "Schweizer Variante. Zubehör für Staubabsaugung in der Modellübersicht.",
  "source": "https://www.mirka.com/de-de/p/Mirka-DEROS-II-650-CH-150---5/"
 },
 {
  "name": "Milwaukee MS 216",
  "brand": "Milwaukee",
  "note": "DEK 26 Absaugset als Zubehör.",
  "source": "https://de.milwaukeetool.eu/de-de/dek-26-absaugset-fur-ms216-kapp-und-gehrungssage/dust-extraction-hood-for-ms-216/"
 },
 {
  "name": "Milwaukee M18 FTR-0X",
  "brand": "Milwaukee",
  "note": "Absaughaube mit DEK 26. Systemname, kein bestätigtes Passmaß.",
  "source": "https://www.milwaukeetool.eu/en-eu/m18-fuel-trim-router/m18-ftr/"
 }
];
