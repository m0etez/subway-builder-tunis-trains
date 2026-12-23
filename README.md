# Trains de Tunis : matériel roulant pour Subway Builder

*Rolling stock of Tunis, Tunisia for [Subway Builder](https://www.subwaybuilder.com): light metro, TGM, RFR and southern suburban trains.*

Ajoute au jeu les rames du métro léger de Tunis, du TGM, du RFR et de la banlieue sud (1.8 ou plus). Va bien avec la carte [Grand Tunis](https://github.com/m0etez/subway-builder-grand-tunis), mais fonctionne sur toutes les villes.

| | Siemens-Duewag | Alstom Citadis 302 | TGM MAN | TGM CRRC (vers 2028) | RFR Hyundai Rotem | Ligne A Hyundai Rotem |
|---|---|---|---|---|---|---|
| Composition | 1 ou 2 unités de 30 m | 2 unités de 32 m, toujours couplées | 1 à 3 unités de 2 voitures, 40 m * | 1 à 3 unités * de 40 m | 1 ou 2 unités * de 4 voitures, 107,9 m | 1 ou 2 unités * de 4 voitures, 80 m * |
| Largeur | 2,47 m | 2,40 m | 2,80 m * | 2,80 m * | 3,10 m * | 2,80 m * |
| Capacité par unité | 150 (46 assis) * | 265 (60 assis) | 300 (90 assis) * | 400 (90 assis) | 1 200 (248 assis) | 848 (192 assis *) |
| Vitesse maximale | 80 km/h * | 70 km/h * | 80 km/h * | 100 km/h | 120 km/h | 120 km/h |

Les deux rames du métro léger roulent sur leurs voies respectives et sur la voie « Light Rail » du jeu. Leurs voies peuvent emprunter la chaussée. Les deux rames du TGM partagent leurs voies, le RFR a la sienne, et ces trois rames roulent aussi sur la voie « Commuter Rail » du jeu. La ligne A est à voie métrique : sa rame ne roule que sur sa propre voie. Ces trains franchissent les routes par des passages à niveau, sans circuler sur la chaussée.

## Sources
- Dimensions, capacité du Citadis (58 assis + 208 debout par unité, arrondis par caisse) et puissance des Siemens (2 × 240 kW) : [Métro léger de Tunis](https://fr.wikipedia.org/wiki/M%C3%A9tro_l%C3%A9ger_de_Tunis)
- Citadis couplés dos à dos : [Railway Technology](https://www.railway-technology.com/projects/tunisialightrail/), qui donne aussi une capacité plus élevée (58 + 276 par unité)
- TGM, 18 trains de deux voitures (motrice + remorque) livrés par MAN et Siemens en 1977-1978 : [LOK Report](https://www.lok-report.de/news/uebersee/42943-tunesien-tunis-besuch-den-man-zuegen-der-vorortbahn-tgm.html)
- TGM CRRC, 18 rames commandées en 2026 : [La Presse](https://www.lapresse.tn/2026/11/08/tgm-18-nouvelles-rames-attendues-en-2028-pour-moderniser-la-ligne-tunis-la-marsa/)
- RFR, 28 rames de quatre voitures pour les lignes D et E : [Réseau ferroviaire rapide de Tunis](https://fr.wikipedia.org/wiki/R%C3%A9seau_ferroviaire_rapide_de_Tunis), [Railway Gazette](https://www.railwaygazette.com/urban/2023/04/20/tunis-finally-opens-rfr-line-e/) (vitesse, longueur) et [IRJ](https://www.railjournal.com/regions/africa/first-tunis-rfr-trains-revealed/) (1 202 places à 6 personnes/m², 248 assises)
- Ligne A, Tunis - Borj Cédria : quatre voitures, 850 places et 120 km/h d'après une ancienne page de la SNCFT (retirée du site, lue par un extrait de moteur de recherche) ; voie métrique : [Railway Gazette](https://www.railwaygazette.com/urban/2023/04/20/tunis-finally-opens-rfr-line-e/)

\* Estimations : capacité et vitesse des Siemens reprises du [TW 6000 de Hanovre](https://en.wikipedia.org/wiki/TW_6000), dont ils dérivent ; vitesse du Citadis typique de la gamme. Pour le TGM MAN, aucune fiche technique publique trouvée : longueur et places assises alignées sur les [rames de remplacement commandées à CRRC](https://www.lapresse.tn/2026/11/08/tgm-18-nouvelles-rames-attendues-en-2028-pour-moderniser-la-ligne-tunis-la-marsa/) (40 m, 90 assis), le reste, dont la marche en unité triple, est supposé. Pour la rame CRRC, le nombre de voitures (2) et la livrée blanche sont supposés. Pour la ligne A, la longueur, la largeur, les places assises et la livrée sont supposées. Accélérations, freinage et rayon des stations sont aussi estimés. Les coûts au mètre de rame sont ceux du light rail du jeu (commuter rail pour le TGM, le RFR et la ligne A).

## Installer
Télécharger `tunis-trains.zip` depuis la [dernière release](../../releases/latest), l'extraire dans un dossier `mods/tunis-trains/` du jeu (sur macOS : `~/Library/Application Support/metro-maker4/mods/tunis-trains/`), puis activer « Trains de Tunis » dans le gestionnaire de mods et redémarrer les mods.

Les six rames ont été testées en circulation dans le jeu 1.8.3. Un mod comme Train Anarchy remplace les limites de composition indiquées plus haut.

## Licence
GPL-3.0. Projet de fan, sans lien avec la Transtu, la SNCFT, les constructeurs ni Subway Builder.
