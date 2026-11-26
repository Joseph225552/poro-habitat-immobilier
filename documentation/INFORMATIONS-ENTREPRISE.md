# Informations sur l’entreprise : sources et statut

Ce document distingue trois catégories d’informations utilisées dans la démonstration.
**Rien de ce qui figure sur le site ne doit être considéré comme officiel avant validation par Poro Habitat Immobilier.**

Toutes les informations de l’entreprise sont centralisées dans `src/config/business.ts`
(et les univers de services dans `src/data/services.ts`).

## 1. Informations publiques retrouvées

Issues de recherches dans des sources publiques (annuaires, cartographie) et transmises pour le projet.

| Information | Valeur | Affichage sur le site |
| --- | --- | --- |
| Nom | PORO HABITAT IMMOBILIER | En-tête, pied de page, pages |
| Secteur | Immobilier | Partout |
| Localisation | Korhogo, Côte d’Ivoire (région du Poro) | Contact, pied de page, À propos |
| Téléphone publié | +225 07 07 70 90 33 | Boutons Appeler et WhatsApp, Contact, pied de page |
| Adresse cartographique | C9PC+293, Korhogo (Plus Code) | Contact, À propos, pied de page, avec lien « Ouvrir dans Google Maps » |
| Horaires publiés | Du mardi au samedi, de 8 h à 18 h | Toujours accompagnés de la mention « à confirmer » |
| Logo | Fichier fourni par le demandeur | En-tête, pied de page, icônes |

Domaines d’activité publiquement mentionnés :

| Domaine | Activités |
| --- | --- |
| A. Immobilier | Location de maisons, location de magasins, vente et achat de biens immobiliers, vente et achat de terrains, accompagnement immobilier |
| B. Gestion immobilière | Gestion de biens, accompagnement des propriétaires, suivi immobilier, accompagnement des locataires et acquéreurs |
| C. Construction et génie civil | Construction, génie civil, réhabilitation, suivi de projets |
| D. Aménagement et foncier | Aménagement foncier, accompagnement de projets fonciers, présentation de projets d’aménagement |
| E. Études et documentation | Élaboration de plans, préparation de devis, conseil immobilier, évaluation, accompagnement technique |
| F. Travaux publics | Activité mentionnée, périmètre non précisé |

Sur le site, ces domaines sont regroupés en **cinq univers** : Immobilier, Foncier, Gestion, Construction (avec les travaux
publics présentés à part, sous réserve) et Études et projets.

## 2. Informations à confirmer avant publication officielle

| Point | Pourquoi | Réglage |
| --- | --- | --- |
| Exactitude du numéro et usage sur WhatsApp | Non vérifié directement auprès de l’entreprise | `phone`, `whatsapp`, `contactVerified` |
| Activation des liens d’appel et WhatsApp | Actifs par défaut ; désactivables pour une présentation publique | `liveContactLinks` |
| Horaires | Les annuaires divergent pour le lundi ; jamais affichés comme définitifs | `openingHours` (`confirmed: false`) |
| Adresse cartographique C9PC+293 | Position issue d’une source cartographique | `plusCode`, `mapsUrl` |
| Liste et périmètre des activités | Issus de sources publiques | `activityGroups`, `src/data/services.ts` |
| Travaux publics | Périmètre exact inconnu ; présentés « sous réserve » | `extension` de l’univers Construction |
| Mode d’intervention | Le site n’affirme pas que chaque prestation est réalisée directement par l’agence | `activitiesNotice` |
| Adresse postale, e-mail, réseaux sociaux | Non trouvés : laissés vides, rien n’est affiché | `streetAddress`, `email`, `socials` |
| Logo en haute définition | Le fichier fourni est peu net et n’a pas de transparence | `src/config/brand.ts` |
| Textes Vision, Mission, Approche, Engagement | Rédigés de façon neutre pour la démonstration | `src/app/a-propos/page.tsx` |

## 3. Contenus fictifs de démonstration

| Contenu | Où | Signalement sur le site |
| --- | --- | --- |
| 10 biens (titres, prix, surfaces, quartiers, caractéristiques) | `src/data/properties.ts` | « EXEMPLE DE DÉMONSTRATION — BIEN NON CONFIRMÉ », « prix indicatif fictif », « localisation illustrative » |
| Visuels 3D (biens, architecture, terrains, lotissement, chantiers, voirie, intérieurs) | `public/images/` | « Illustration conceptuelle 3D » ; jamais présentés comme des réalisations |
| Plans (villa, lotissement) et dossier d’étude | `src/components/illustrations/`, `public/images/plans/` | « Plan illustratif », « document de démonstration, non contractuel », aucun montant |
| Galerie « Nos réalisations » | `src/data/gallery.ts` | Avertissement en tête de page et sur chaque visuel |
| Vidéos d’accueil | `public/videos/` | Mention « Illustration 3D conceptuelle » sur le hero |
| Formulaire de contact | `src/components/contact/ContactForm.tsx` | « Formulaire de démonstration — aucune demande réelle n’est transmise » |
| Étapes « De l’étude au chantier » | `src/components/services/ProjectJourney.tsx` | Mention indiquant que leur articulation est à préciser avec l’entreprise |

**N’ont pas été inventés :** témoignages, avis ou notes, chiffres (clients, biens vendus, années d’expérience), date de
création, effectif, certifications, partenariats, garanties, modalités contractuelles, réalisations, comptes de réseaux
sociaux.
