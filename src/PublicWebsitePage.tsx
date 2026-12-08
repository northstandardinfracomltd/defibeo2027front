/**
 * ============================================================================
 * DEFIBEO — PAGE VITRINE PUBLIQUE AUTONOME (STANDALONE & EXTRACTIBLE)
 * ============================================================================
 * Ce composant est 100% autonome (aucune dépendance locale externe).
 * Il peut être copié/collé tel quel dans un dépôt Git séparé (React / Vite / Next.js).
 *
 * SOURCES DES POLICES (incluses dans l'entête CSS ci-dessous) :
 * - DefibeoMain / Civilprom : https://civilprom.s3.eu-north-1.amazonaws.com/Civilprom1.otf
 * - Gochi / DefibeoAlternative : https://civilprom.s3.eu-north-1.amazonaws.com/gochi.otf
 *
 * SOURCES DES ASSETS OFFICIELS DEFIBEO :
 * - Logo icône : https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-iconlogo.svg
 * - Logo complet : https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-logowithtext.svg
 * - Logo blanc : https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-whiteicon.svg
 * - Illustration gauche : https://civilprom.s3.eu-north-1.amazonaws.com/loginpcillustration.svg
 * - Illustration carte : https://civilprom.s3.eu-north-1.amazonaws.com/illustrationdevenirv2.svg
 * - Badge Google Developer Program : https://civilprom.s3.eu-north-1.amazonaws.com/defibeowebsite-gdp.svg
 * - Bannière SEO / OpenGraph : https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-seobanner.png
 * - Favicon : https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-favicon.png
 * ============================================================================
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';

export interface PublicWebsitePageProps {
  /**
   * URL personnalisée vers la page de connexion (par défaut "/" dans le logiciel actuel,
   * ou toute URL externe lorsque la page est hébergée sur un dépôt Git distinct).
   */
  loginUrl?: string;
}

interface AiTopicTag {
  id: string;
  label: string;
  defaultQuestion: string;
  suggestions: string[];
  answer: string;
}

const AI_TOPICS: AiTopicTag[] = [
  {
    id: 'offres-tarifs',
    label: 'Offres & Tarifs',
    defaultQuestion: 'Quels sont les offres et tarifs TTC du logiciel Defibeo ?',
    suggestions: [
      'Détail des 3 forfaits TTC ?',
      'Tarif des extensions Eduxeo & Extincteo ?',
      'Remise sur l’abonnement annuel ?',
      'La Webapp Technicien est-elle incluse ?',
    ],
    answer:
      'Defibeo est proposé en 3 formules TTC incluant toutes les fonctionnalités de la plateforme et la Webapp Technicien :\n• Tarif 1 (jusqu’à 500 DAE · 1 utilisateur) : Licence 1 500€ TTC puis 150€ TTC/mois (ou 1 500€ TTC/an).\n• Tarif 2 (jusqu’à 4 000 DAE · 6 admins + 6 techniciens) : Licence 3 000€ TTC puis 300€ TTC/mois (ou 3 000€ TTC/an).\n• Tarif 3 (DAE et utilisateurs illimités) : Licence 6 000€ TTC puis 600€ TTC/mois (ou 6 700€ TTC/an).\n\nOptions à coût unique (sans surcoût mensuel) : Extension Eduxeo (+700€ TTC) et Extension Extincteo (+1 000€ TTC).',
  },
  {
    id: 'inscription-deploiement',
    label: 'Inscription & Déploiement',
    defaultQuestion: 'Comment se déroulent l’inscription, la reprise de données et le déploiement de Defibeo ?',
    suggestions: [
      'Import de mon parc Excel existant ?',
      'Délai de mise en service ?',
      'Accompagnement et formation des équipes ?',
      'Personnalisation aux couleurs de mon entreprise ?',
    ],
    answer:
      'L’inscription et le déploiement de votre environnement Defibeo sont rapides et clés en main :\n• Ouverture de votre environnement dédié : création et personnalisation de votre plateforme dès validation de votre formule.\n• Reprise et import de votre parc : importation assistée de vos défibrillateurs, clients, contrats et dates de péremption (batteries, électrodes) depuis vos fichiers Excel ou votre outil actuel.\n• Mise en route & accompagnement : configuration des comptes administrateurs, de la Webapp Technicien et des accès Portail Clients pour une exploitation immédiate.',
  },
  {
    id: 'rapports-gmao',
    label: 'Rapports & GMAO',
    defaultQuestion: 'Comment fonctionnent les rapports d’intervention et la GMAO dans Defibeo ?',
    suggestions: [
      'Génération PDF avec tracé ECG ?',
      'Gestion des matériels de prêt ?',
      'Validation par signature ou code PIN ?',
      'Modération avant envoi au client ?',
    ],
    answer:
      'Le module Rapports & GMAO de Defibeo génère automatiquement des rapports d’intervention PDF normés et horodatés : contrôles visuels et fonctionnels, test de choc et tracé ECG, photos d’installation, gestion complète des matériels de prêt (avec alerte dédiée tant que le prêt est actif) et validation sur site par signature tactile ou code PIN client.\n\nChaque rapport peut être vérifié ou corrigé au bureau avant sa validation finale, met automatiquement à jour les dates de péremption du défibrillateur (ou autre matériel technique) et est transmis instantanément au client.',
  },
  {
    id: 'interventions-fsm',
    label: 'Interventions & FSM',
    defaultQuestion: 'Comment Defibeo gère-t-il la planification des interventions et tournées FSM ?',
    suggestions: [
      'Filtrage par secteur et code postal ?',
      'Campagnes d’avisage client ?',
      'Optimisation des itinéraires ?',
      'Assignation en masse aux techniciens ?',
    ],
    answer:
      'Le moteur FSM (Field Service Management) centralise la planification de vos maintenances préventives et curatives. Vous filtrez votre parc par département, code postal, client ou échéance de péremption (30/90 jours), puis créez et assignez des tournées optimisées à vos techniciens en quelques clics.\n\nDefibeo intègre également la gestion des campagnes d’avisage avec suivi des réponses clients, la visualisation cartographique des itinéraires de tournée et la synchronisation en temps réel avec la Webapp Technicien.',
  },
  {
    id: 'tracabilite',
    label: 'Traçabilité',
    defaultQuestion: 'Comment est assurée la traçabilité réglementaire du parc de défibrillateurs ?',
    suggestions: [
      'Suivi des lots batteries et électrodes ?',
      'Calcul du taux de conformité ?',
      'Campagnes d’Auto-Vigilance ?',
      'Conformité Géo’DAE & Atlasanté ?',
    ],
    answer:
      'Defibeo assure une traçabilité unitaire exhaustive de chaque défibrillateur (DAE) et équipement : numéros de série, localisation précise, modèles de coffrets, numéros de lots et dates de péremption des batteries et électrodes (adultes et pédiatriques).\n\nLa plateforme calcule en continu le taux de conformité du parc, déclenche des alertes préventives automatiques, orchestre les campagnes mensuelles d’Auto-Vigilance par email et produit les exports normalisés pour la base nationale Géo’DAE / Atlasanté.',
  },
  {
    id: 'support-clients',
    label: 'Support Clients',
    defaultQuestion: 'Comment fonctionne le module Support Clients et la gestion des tickets SAV ?',
    suggestions: [
      'Ouverture de ticket par QR code ?',
      'Déclaration de DAE utilisé ?',
      'Transformation en mission FSM ?',
      'Suivi des statuts Nouveau / En cours / Résolu ?',
    ],
    answer:
      'Le module Support Clients centralise toutes les demandes d’assistance et signalements SAV : défibrillateur utilisé en urgence, anomalie de voyant, coffret endommagé ou commande de consommables. Les tickets peuvent être créés par vos clients depuis leur Portail Client ou en scannant le QR code apposé sur l’appareil.\n\nVos équipes suivent l’état d’avancement (Nouveau, En cours, Résolu), déclenchent une intervention FSM ou un dossier CRM en un clic et notifient automatiquement le client à chaque étape.',
  },
  {
    id: 'crm',
    label: 'CRM',
    defaultQuestion: 'Quelles sont les fonctionnalités du module CRM intégré à Defibeo ?',
    suggestions: [
      'Gestion des devis et commandes ?',
      'Suivi des contrats de maintenance ?',
      'Relances commerciales par email ?',
      'Synchronisation comptable Pennylane ?',
    ],
    answer:
      'Le CRM métier de Defibeo regroupe le suivi de vos prospects, clients multi-sites, contrats d’infogérance et opportunités commerciales. Vous rédigez et transformez vos devis et bons de commande directement dans l’interface, consignez l’historique des échanges et programmez vos relances par email.\n\nLe module est nativement connecté au parc technique du client et propose une passerelle de synchronisation avec votre facturation (notamment via l’intégration Pennylane).',
  },
  {
    id: 'satisfaction',
    label: 'Satisfaction',
    defaultQuestion: 'Comment Defibeo mesure-t-il la satisfaction client après les interventions ?',
    suggestions: [
      'Envoi automatique de questionnaire ?',
      'Notation par étoiles et avis ?',
      'Rattachement au rapport GMAO ?',
      'Suivi de la qualité par technicien ?',
    ],
    answer:
      'Le module Satisfaction vous permet de mesurer en continu la qualité perçue de vos interventions terrain. À l’issue d’une maintenance, le client accède à un formulaire d’évaluation épuré lui permettant de télécharger son rapport PDF, d’attribuer une note par étoiles et de laisser un commentaire.\n\nChaque avis est automatiquement relié à la référence d’intervention et au technicien concerné, avec calcul du score moyen de satisfaction et consultation instantanée des détails de la mission.',
  },
  {
    id: 'stocks',
    label: 'Stocks',
    defaultQuestion: 'Comment fonctionne la gestion des stocks, dépôts véhicules et expéditions ?',
    suggestions: [
      'Stock central et stocks véhicules ?',
      'Traçabilité des stocks distribués ?',
      'Achats fournisseurs et expéditions ?',
      'Inventaires techniciens ?',
    ],
    answer:
      'Defibeo pilote l’ensemble de votre chaîne logistique à travers trois vues complémentaires : le Stock central, les Stocks véhicules affectés à chaque technicien et l’historique des Stocks distribués lors des interventions.\n\nVous suivez les quantités, seuils d’alerte, numéros de lot et dates de péremption, gérez vos achats fournisseurs ainsi que vos expéditions (avec détail de colisage), et réalisez des inventaires contradictoires directement depuis la Webapp ou le back-office.',
  },
  {
    id: 'temps',
    label: 'Temps',
    defaultQuestion: 'Comment fonctionne le suivi des temps de travail et pointages dans Defibeo ?',
    suggestions: [
      'Pointage depuis la Webapp mobile ?',
      'Gestion des pauses et amplitudes ?',
      'Feuilles d’heures par collaborateur ?',
      'Export des heures pour la paie ?',
    ],
    answer:
      'Le module Temps assure le suivi horaire précis de vos techniciens et collaborateurs. Depuis leur Webapp mobile ou leur poste, les équipes enregistrent leurs prises de service, pauses et fins de journée en un clic.\n\nLes responsables disposent d’un tableau de bord consolidé calculant automatiquement les durées travaillées, les amplitudes journalières et les cumuls hebdomadaires ou mensuels, avec export direct des feuilles de temps pour la gestion sociale et la paie.',
  },
  {
    id: 'variables',
    label: 'Variables',
    defaultQuestion: 'À quoi sert le module Variables dans le paramétrage de Defibeo ?',
    suggestions: [
      'Catalogue des modèles de DAE ?',
      'Modèles de batteries et électrodes ?',
      'Modèles de coffrets et durées de vie ?',
      'Standardisation des saisies terrain ?',
    ],
    answer:
      'Le module Variables constitue le référentiel technique central de votre environnement Defibeo. Vous y configurez vos catalogues officiels de modèles de défibrillateurs, modèles de coffrets, modèles d’électrodes et modèles de batteries, avec leurs marques et caractéristiques associées.\n\nCe référentiel alimente automatiquement tous les formulaires du bureau et de la Webapp Technicien pour garantir une saisie rapide, normée et sans erreur sur l’ensemble de votre parc.',
  },
  {
    id: 'messagerie',
    label: 'Messagerie',
    defaultQuestion: 'Comment fonctionne la Messagerie interne entre le bureau et les techniciens ?',
    suggestions: [
      'Raccourci intelligent « / » ?',
      'Partage de fiches DAE et rapports ?',
      'Envoi de photos et documents ?',
      'Synchronisation temps réel ?',
    ],
    answer:
      'La Messagerie intégrée connecte en temps réel vos équipes administratives et vos techniciens sur le terrain, sans recourir à des applications externes non sécurisées. Elle prend en charge l’envoi de photos, de documents et les indicateurs de présence.\n\nSon atout majeur est la commande intelligente « / » : en tapant « / » dans le champ de message, vous pouvez citer et insérer en un clic une carte interactive de Défibrillateur, un Client, un Rapport GMAO ou une Mission FSM.',
  },
  {
    id: 'situation-temps-reel',
    label: 'Situation Temps Réel',
    defaultQuestion: 'Que permet la vue Situation Temps Réel et le mode écran TV ?',
    suggestions: [
      'Cartographie live des opérations ?',
      'Suivi d’avancement des tournées ?',
      'Mode Plein Écran / Projection TV ?',
      'Visualisation des urgences SAV ?',
    ],
    answer:
      'Le module Situation Temps Réel est une véritable tour de contrôle opérationnelle. Il affiche sur une carte interactive la position et l’avancement en direct des interventions de la journée, les indicateurs de performance (passages réalisés, en cours, restants) et les alertes prioritaires.\n\nIl intègre un mode Projection TV haute lisibilité conçu pour être affiché en continu sur les écrans muraux de votre centre de supervision ou salle d’exploitation.',
  },
  {
    id: 'webapp-technicien',
    label: 'Webapp Technicien',
    defaultQuestion: 'Quelles sont les fonctionnalités de la Webapp Technicien sur smartphone ?',
    suggestions: [
      'Feuille de route et guidage GPS ?',
      'Scan optique des codes-barres et lots ?',
      'Saisie des tickets de caisse / frais ?',
      'La Webapp est-elle incluse dans les tarifs ?',
    ],
    answer:
      'Incluse nativement dans tous les forfaits Defibeo, la Webapp Technicien offre une interface mobile fluide pensée pour le terrain : consultation de l’agenda des missions FSM, lancement de l’itinéraire GPS, saisie guidée des rapports GMAO avec lecture optique par caméra des numéros de série et codes-barres (DataMatrix/EAN), gestion du stock véhicule et inventaires.\n\nElle intègre également le pointage horaire, la déclaration des notes de frais (tickets de caisse avec photo du justificatif) et la messagerie d’équipe.',
  },
  {
    id: 'portail-clients',
    label: 'Portail Clients',
    defaultQuestion: 'Que peuvent faire vos clients finaux depuis leur Portail Clients ?',
    suggestions: [
      'Supervision multi-sites du parc ?',
      'Téléchargement des rapports PDF ?',
      'Réponse aux relevés d’Auto-Vigilance ?',
      'Ouverture de tickets d’assistance ?',
    ],
    answer:
      'Le Portail Clients offre à vos clients finaux (collectivités, entreprises, grands comptes multi-sites) un espace extranet sécurisé disponible 24h/24. Ils y consultent la cartographie et le statut de conformité de l’ensemble de leurs défibrillateurs, téléchargent leurs rapports d’intervention PDF et leur registre de maintenance.\n\nIls peuvent également valider leurs contrôles périodiques d’Auto-Vigilance et déclarer un incident ou une demande SAV en quelques secondes.',
  },
  {
    id: 'ressources-ged',
    label: 'Ressources & GED',
    defaultQuestion: 'Comment fonctionne le module Ressources & GED (Gestion Électronique de Documents) ?',
    suggestions: [
      'Centralisation des notices techniques ?',
      'Accès depuis la Webapp Technicien ?',
      'Archivage des certificats et contrats ?',
      'Vidéos et guides de formation ?',
    ],
    answer:
      'Le module Ressources & GED centralise toute votre bibliothèque documentaire et réglementaire : manuels constructeurs par modèle de DAE, fiches de procédures techniques, certificats de conformité, documents contractuels et supports vidéo.\n\nChaque document est classé, recherchable instantanément et accessible aussi bien par les gestionnaires au bureau que par les techniciens en intervention depuis leur Webapp mobile.',
  },
  {
    id: 'extension-eduxeo',
    label: 'Extension Eduxeo',
    defaultQuestion: 'Que comprend l’extension Eduxeo dédiée aux formations et émargements ?',
    suggestions: [
      'Gestion des sessions et stagiaires ?',
      'Feuilles d’émargement numériques ?',
      'Génération automatique des certificats ?',
      'Quel est le tarif de l’extension Eduxeo ?',
    ],
    answer:
      'L’extension Eduxeo intègre directement dans Defibeo un module complet de gestion des formations (initiation à l’utilisation du DAE, gestes de premiers secours, sensibilisation) : planification des sessions, gestion du fichier des stagiaires, signature tactile des feuilles d’émargement numériques et génération automatique des attestations et certificats de formation.\n\nEduxeo est activable sur tous les forfaits pour un paiement unique de 700€ TTC lors de l’acquisition de la licence (sans aucun surcoût mensuel).',
  },
  {
    id: 'extension-extincteo',
    label: 'Extension Extincteo',
    defaultQuestion: 'Que comprend l’extension Extincteo pour la maintenance des extincteurs ?',
    suggestions: [
      'Gestion du parc d’extincteurs ?',
      'Tournées FSM et rapports GMAO incendie ?',
      'Mutualisation avec le parc DAE ?',
      'Quel est le tarif de l’extension Extincteo ?',
    ],
    answer:
      'L’extension Extincteo étend la puissance du FSM et de la GMAO Defibeo à la gestion et la vérification périodique des parcs d’extincteurs et matériels de sécurité incendie. Vos techniciens gèrent sur une seule et même interface leurs tournées DAE et extincteurs, saisissent leurs rapports de vérification réglementaire et partagent un Portail Client unifié.\n\nExtincteo est disponible en option sur tous les forfaits pour un coût unique de 1 000€ TTC (sans abonnement mensuel supplémentaire).',
  },
];

const INITIAL_SUGGESTION_PILLS: string[] = [
  'Quels sont les tarifs TTC ?',
  'Rapports GMAO & tracé ECG ?',
  'Comment fonctionne la Webapp Technicien ?',
  'Conformité Géo’DAE & Traçabilité ?',
  'Extensions Eduxeo & Extincteo ?',
];

function buildSimulatedAiResponse(questionText: string): { answer: string; topicId: string } {
  const q = questionText.toLowerCase();

  if (
    q.includes('tarif') ||
    q.includes('offre') ||
    q.includes('prix') ||
    q.includes('coût') ||
    q.includes('cout') ||
    q.includes('licence') ||
    q.includes('abonnement') ||
    q.includes('forfait') ||
    q.includes('combien')
  ) {
    const topic = AI_TOPICS.find((t) => t.id === 'offres-tarifs')!;
    return {
      topicId: topic.id,
      answer: topic.answer,
    };
  }

  if (
    q.includes('inscription') ||
    q.includes('déploiement') ||
    q.includes('deploiement') ||
    q.includes('import') ||
    q.includes('migration') ||
    q.includes('démarrer') ||
    q.includes('demarrer') ||
    q.includes('mise en service')
  ) {
    const topic = AI_TOPICS.find((t) => t.id === 'inscription-deploiement')!;
    return {
      topicId: topic.id,
      answer: topic.answer,
    };
  }

  if (q.includes('eduxeo') || q.includes('formation') || q.includes('stagiaire') || q.includes('émargement') || q.includes('emargement') || q.includes('certificat')) {
    const topic = AI_TOPICS.find((t) => t.id === 'extension-eduxeo')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('extincteo') || q.includes('extincteur') || q.includes('incendie')) {
    const topic = AI_TOPICS.find((t) => t.id === 'extension-extincteo')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('ged') || q.includes('ressource') || q.includes('document') || q.includes('notice') || q.includes('manuel')) {
    const topic = AI_TOPICS.find((t) => t.id === 'ressources-ged')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('portail') || q.includes('extranet') || q.includes('multi-site')) {
    const topic = AI_TOPICS.find((t) => t.id === 'portail-clients')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('webapp') || q.includes('mobile') || q.includes('smartphone') || q.includes('scan') || q.includes('frais') || q.includes('caisse')) {
    const topic = AI_TOPICS.find((t) => t.id === 'webapp-technicien')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('temps réel') || q.includes('temps reel') || q.includes('situation') || q.includes('tv') || q.includes('live')) {
    const topic = AI_TOPICS.find((t) => t.id === 'situation-temps-reel')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('messagerie') || q.includes('chat') || q.includes('message') || q.includes('discussion')) {
    const topic = AI_TOPICS.find((t) => t.id === 'messagerie')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('variable') || q.includes('catalogue') || q.includes('modèle') || q.includes('modele') || q.includes('référentiel') || q.includes('referentiel')) {
    const topic = AI_TOPICS.find((t) => t.id === 'variables')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('temps') || q.includes('pointage') || q.includes('heure') || q.includes('paie') || q.includes('pause')) {
    const topic = AI_TOPICS.find((t) => t.id === 'temps')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('stock') || q.includes('inventaire') || q.includes('fournisseur') || q.includes('achat') || q.includes('expédition') || q.includes('expedition') || q.includes('colisage')) {
    const topic = AI_TOPICS.find((t) => t.id === 'stocks')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('satisfaction') || q.includes('avis') || q.includes('étoile') || q.includes('etoile') || q.includes('évaluation') || q.includes('evaluation')) {
    const topic = AI_TOPICS.find((t) => t.id === 'satisfaction')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('crm') || q.includes('devis') || q.includes('commande') || q.includes('pennylane') || q.includes('relance') || q.includes('prospect')) {
    const topic = AI_TOPICS.find((t) => t.id === 'crm')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (q.includes('support') || q.includes('ticket') || q.includes('sav') || q.includes('incident') || q.includes('assistance')) {
    const topic = AI_TOPICS.find((t) => t.id === 'support-clients')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('traçabilité') ||
    q.includes('tracabilite') ||
    q.includes('géo') ||
    q.includes('geo') ||
    q.includes('atlasanté') ||
    q.includes('atlasante') ||
    q.includes('vigilance') ||
    q.includes('péremption') ||
    q.includes('peremption') ||
    q.includes('conformité') ||
    q.includes('conformite')
  ) {
    const topic = AI_TOPICS.find((t) => t.id === 'tracabilite')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('intervention') ||
    q.includes('tournée') ||
    q.includes('tournee') ||
    q.includes('fsm') ||
    q.includes('planification') ||
    q.includes('secteur') ||
    q.includes('postal') ||
    q.includes('avisage')
  ) {
    const topic = AI_TOPICS.find((t) => t.id === 'interventions-fsm')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('rapport') ||
    q.includes('gmao') ||
    q.includes('pdf') ||
    q.includes('ecg') ||
    q.includes('prêt') ||
    q.includes('pret') ||
    q.includes('signature') ||
    q.includes('pin')
  ) {
    const topic = AI_TOPICS.find((t) => t.id === 'rapports-gmao')!;
    return { topicId: topic.id, answer: topic.answer };
  }

  return {
    topicId: 'tracabilite',
    answer:
      'Defibeo réunit sur une interface unique l’ensemble de vos modules métiers : Rapports & GMAO, Interventions & FSM, Traçabilité & Géo’DAE, Support Clients, CRM, Satisfaction, Stocks, Temps, Variables, Messagerie interne, Situation Temps Réel, Webapp Technicien, Portail Clients, Ressources & GED ainsi que les extensions Eduxeo et Extincteo.',
  };
}

const STANDALONE_FONT_AND_LAYOUT_CSS = `
  @font-face {
    font-family: "Civilprom";
    src: url("https://civilprom.s3.eu-north-1.amazonaws.com/Civilprom1.otf") format("opentype");
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
    ascent-override: 92%;
    descent-override: 22%;
    line-gap-override: 0%;
  }

  @font-face {
    font-family: "DefibeoMain";
    src: url("https://civilprom.s3.eu-north-1.amazonaws.com/Civilprom1.otf") format("opentype");
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
    ascent-override: 92%;
    descent-override: 22%;
    line-gap-override: 0%;
  }

  @font-face {
    font-family: "Gochi";
    src: url("https://civilprom.s3.eu-north-1.amazonaws.com/gochi.otf") format("opentype");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "DefibeoAlternative";
    src: url("https://civilprom.s3.eu-north-1.amazonaws.com/gochi.otf") format("opentype");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  #defibeo-public-vitrine,
  #defibeo-public-vitrine * {
    box-sizing: border-box;
    font-family: "DefibeoMain", "Civilprom", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
  }

  #defibeo-public-vitrine {
    width: 100%;
    min-height: 100vh;
    background-color: #f9fbfd;
    color: #0f172a;
    display: flex;
    flex-direction: row;
    overflow-x: hidden;
  }

  /* Fixed webview split layout on desktop (>= 1100px) */
  @media (min-width: 1100px) {
    #defibeo-public-vitrine {
      height: 100vh;
      max-height: 100vh;
      overflow: hidden;
    }
    #defibeo-vitrine-left,
    #defibeo-vitrine-right {
      width: 50%;
      height: 100vh;
      max-height: 100vh;
      overflow: hidden;
      flex-shrink: 0;
    }
  }

  /* Mobile & Tablet layout (< 1100px): left pane stacked on top of right pane without clipping or overlap */
  @media (max-width: 1099px) {
    #defibeo-public-vitrine {
      flex-direction: column;
      height: auto;
      overflow-y: visible;
      overflow-x: hidden;
    }
    #defibeo-vitrine-left {
      width: 100%;
      height: auto;
      min-height: 100svh;
      padding: 22px 20px 20px !important;
      overflow: hidden;
      flex-shrink: 0;
    }
    #defibeo-vitrine-left .defibeo-left-hero-body {
      margin: 28px 0 185px 0 !important;
      padding-bottom: 0 !important;
    }
    #defibeo-vitrine-left .defibeo-left-columns-svg {
      height: 230px !important;
      min-height: 210px !important;
      max-height: 250px !important;
    }
    #defibeo-vitrine-right {
      width: 100%;
      height: auto;
      min-height: 100svh;
      padding: 24px 0 22px 0 !important;
      gap: 22px;
      overflow: hidden;
      flex-shrink: 0;
      border-left: none !important;
      border-top: 1px solid rgba(220, 225, 234, 0.65);
    }
  }

  @keyframes defibeoBtnHoverBounce {
    0% {
      transform: scale(1);
    }
    40% {
      transform: scale(1.06);
    }
    75% {
      transform: scale(0.96);
    }
    100% {
      transform: scale(1);
    }
  }

  .defibeo-vitrine-btn-primary {
    background: linear-gradient(180deg, #3b63ff 0%, #2046f5 100%);
    background-color: #2e54ff;
    color: #ffffff;
    border-radius: 22px;
    corner-shape: squircle;
    font-size: 18px;
    height: 45px;
    padding: 9px 18px;
    box-sizing: border-box;
    border: none;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    white-space: nowrap;
    will-change: transform;
    box-shadow:
      inset 0 3px 4px rgba(255, 255, 255, 0.52),
      inset 0 -3.5px 5px rgba(7, 20, 105, 0.48),
      inset 0 0 0 1px rgba(120, 165, 255, 0.32),
      0 6px 14px -3px rgba(46, 84, 255, 0.38),
      0 2px 4px rgba(15, 23, 42, 0.12);
    transition: background 160ms ease, box-shadow 160ms ease;
  }

  .defibeo-vitrine-btn-primary:hover {
    background: linear-gradient(180deg, #3259ff 0%, #183ee6 100%);
    background-color: #1f45f0;
    box-shadow:
      inset 0 3px 4.5px rgba(255, 255, 255, 0.58),
      inset 0 -3.5px 5px rgba(5, 16, 90, 0.52),
      inset 0 0 0 1px rgba(140, 180, 255, 0.38),
      0 8px 18px -3px rgba(46, 84, 255, 0.45),
      0 3px 6px rgba(15, 23, 42, 0.15);
    animation: defibeoBtnHoverBounce 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .defibeo-vitrine-btn-dark {
    background: linear-gradient(180deg, #1e293b 0%, #0b1120 100%);
    background-color: #0f172a;
    color: #ffffff;
    border-radius: 22px;
    corner-shape: squircle;
    font-size: 18px;
    height: 45px;
    padding: 9px 18px;
    box-sizing: border-box;
    border: none;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    white-space: nowrap;
    will-change: transform;
    box-shadow:
      inset 0 3px 4px rgba(255, 255, 255, 0.36),
      inset 0 -3.5px 5px rgba(0, 0, 0, 0.65),
      inset 0 0 0 1px rgba(255, 255, 255, 0.14),
      0 6px 14px -3px rgba(15, 23, 42, 0.32),
      0 2px 4px rgba(15, 23, 42, 0.14);
    transition: opacity 160ms ease, box-shadow 160ms ease;
  }

  .defibeo-vitrine-btn-dark:hover {
    opacity: 0.96;
    box-shadow:
      inset 0 3px 4.5px rgba(255, 255, 255, 0.42),
      inset 0 -3.5px 5px rgba(0, 0, 0, 0.7),
      inset 0 0 0 1px rgba(255, 255, 255, 0.18),
      0 8px 18px -3px rgba(15, 23, 42, 0.38),
      0 3px 6px rgba(15, 23, 42, 0.18);
    animation: defibeoBtnHoverBounce 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  #defibeo-public-vitrine .material-symbols-outlined {
    font-family: "Material Symbols Outlined" !important;
    font-weight: normal;
    font-style: normal;
    font-size: 19px;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    -webkit-font-feature-settings: "liga";
    -webkit-font-smoothing: antialiased;
  }

  .defibeo-vitrine-btn-lang {
    position: relative;
    background: linear-gradient(180deg, #f8fafc 0%, #e6ecf3 100%);
    background-color: #eef2f6;
    color: #475569;
    border-radius: 22px;
    corner-shape: squircle;
    font-size: 18px;
    height: 45px;
    padding: 9px 18px;
    box-sizing: border-box;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    white-space: nowrap;
    will-change: transform;
    box-shadow:
      inset 0 2.5px 3.5px rgba(255, 255, 255, 0.95),
      inset 0 -3px 4.5px rgba(148, 163, 184, 0.38),
      inset 0 0 0 1px rgba(255, 255, 255, 0.75),
      0 4px 10px -2px rgba(15, 23, 42, 0.08);
    transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;
  }

  .defibeo-vitrine-btn-lang:hover {
    background: linear-gradient(180deg, #f1f5f9 0%, #dce4ee 100%);
    background-color: #e2e8f0;
    color: #0f172a;
    animation: defibeoBtnHoverBounce 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .defibeo-vitrine-focusable:focus-visible {
    outline: 2.5px solid #ffffff;
    outline-offset: 2px;
  }

  .defibeo-vitrine-left-focusable:focus-visible {
    outline: 2.5px solid #2e54ff;
    outline-offset: 2px;
  }

  /* Iridescent AI Reflection Orb animations */
  @keyframes defibeoOrbFloat {
    0%, 100% {
      transform: translateY(0px) scale(1);
    }
    50% {
      transform: translateY(-6px) scale(1.025);
    }
  }

  @keyframes defibeoOrbThinkingPulse {
    0%, 100% {
      transform: translateY(0px) scale(1) rotate(0deg);
    }
    50% {
      transform: translateY(-4px) scale(1.09) rotate(12deg);
    }
  }

  @keyframes defibeoOrbSpecularSpin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes defibeoCursorBlink {
    0%, 49% {
      opacity: 1;
    }
    50%, 100% {
      opacity: 0;
    }
  }

  .defibeo-ai-orb-wrapper {
    animation: defibeoOrbFloat 4.2s ease-in-out infinite;
    transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .defibeo-ai-orb-wrapper.is-thinking {
    animation: defibeoOrbThinkingPulse 1.15s ease-in-out infinite;
  }

  .defibeo-ai-orb-inner-swirl {
    animation: defibeoOrbSpecularSpin 9s linear infinite;
  }

  .defibeo-ai-orb-wrapper.is-thinking .defibeo-ai-orb-inner-swirl {
    animation-duration: 2.2s;
  }

  /* Slow ambient top gradient on right column mixing blue/cyan, emerald/mint green, and soft yellow */
  @keyframes defibeoRightTopMeshFlow {
    0% {
      background-position: 0% 0%;
    }
    50% {
      background-position: 100% 35%;
    }
    100% {
      background-position: 0% 0%;
    }
  }

  @keyframes defibeoRightOrbDriftBlueTeal {
    0% {
      transform: translate3d(-12%, -8%, 0) scale(1);
    }
    50% {
      transform: translate3d(18%, 6%, 0) scale(1.12);
    }
    100% {
      transform: translate3d(-4%, -4%, 0) scale(0.96);
    }
  }

  @keyframes defibeoRightOrbDriftGreen {
    0% {
      transform: translate3d(14%, -10%, 0) scale(1.05);
    }
    50% {
      transform: translate3d(-16%, 8%, 0) scale(0.95);
    }
    100% {
      transform: translate3d(8%, -2%, 0) scale(1.1);
    }
  }

  @keyframes defibeoRightOrbDriftYellow {
    0% {
      transform: translate3d(-4%, -12%, 0) scale(0.96);
    }
    50% {
      transform: translate3d(-22%, 4%, 0) scale(1.14);
    }
    100% {
      transform: translate3d(15%, -6%, 0) scale(1.02);
    }
  }

  .defibeo-right-top-ambient-mesh {
    background: linear-gradient(
      115deg,
      rgba(27, 142, 248, 0.17) 0%,
      rgba(45, 212, 191, 0.16) 24%,
      rgba(74, 222, 128, 0.15) 48%,
      rgba(253, 224, 71, 0.17) 72%,
      rgba(56, 189, 248, 0.16) 100%
    );
    background-size: 240% 240%;
    animation: defibeoRightTopMeshFlow 18s ease-in-out infinite;
  }

  .defibeo-right-top-blob-blue {
    animation: defibeoRightOrbDriftBlueTeal 15s ease-in-out infinite alternate;
    will-change: transform;
  }

  .defibeo-right-top-blob-green {
    animation: defibeoRightOrbDriftGreen 19s ease-in-out infinite alternate;
    will-change: transform;
  }

  .defibeo-right-top-blob-yellow {
    animation: defibeoRightOrbDriftYellow 17s ease-in-out infinite alternate;
    will-change: transform;
  }

  /* Topic pill tag styling (whiter liquid-glass — NO emojis) */
  .defibeo-ai-topic-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 16px;
    border-radius: 9999px;
    font-size: 14.5px;
    font-weight: 500;
    color: #0f172a;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.92) 0%,
      rgba(255, 255, 255, 0.76) 100%
    );
    border: 1px solid rgba(255, 255, 255, 0.88);
    box-shadow:
      inset 0 1px 1.5px rgba(255, 255, 255, 0.98),
      inset 0 -1px 1px rgba(255, 255, 255, 0.55),
      0 6px 18px -4px rgba(14, 116, 244, 0.14),
      0 2px 5px rgba(15, 23, 42, 0.05);
    cursor: pointer;
    user-select: none;
    white-space: nowrap;
    transition: all 200ms cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(20px) saturate(190%);
    -webkit-backdrop-filter: blur(20px) saturate(190%);
  }

  .defibeo-ai-topic-pill.is-inactive {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.92) 0%,
      rgba(255, 255, 255, 0.76) 100%
    );
    color: #0f172a;
  }

  .defibeo-ai-topic-pill.is-inactive:hover,
  .defibeo-ai-topic-pill:hover {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(255, 255, 255, 0.88) 100%
    );
    color: #000000;
    border-color: rgba(255, 255, 255, 1);
    box-shadow:
      inset 0 1px 2px rgba(255, 255, 255, 1),
      0 10px 22px -5px rgba(14, 116, 244, 0.22),
      0 2px 6px rgba(15, 23, 42, 0.07);
    transform: translateY(-1px);
  }

  .defibeo-ai-topic-pill.is-active {
    background: #ffffff;
    color: #0f172a;
    font-weight: 700;
    border-color: #ffffff;
    box-shadow:
      inset 0 1px 2px rgba(255, 255, 255, 1),
      0 10px 24px -6px rgba(14, 116, 244, 0.25),
      0 2px 6px rgba(15, 23, 42, 0.06);
  }

  /* Bottom suggestion capsule styling (NO borders) */
  .defibeo-ai-suggestion-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 15px;
    border-radius: 9999px;
    background-color: #f2f5f9;
    color: #000000;
    border: none;
    font-size: 17px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: all 170ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .defibeo-ai-suggestion-pill:hover {
    background-color: #e6ebf2;
    color: #000000;
    transform: translateY(-1px);
  }

  /* Raw text 'Réflexion…' under the orb with shrink effect */
  .defibeo-thinking-raw {
    display: block;
    text-align: center;
    color: #475569;
    font-weight: 500;
    overflow: hidden;
    white-space: nowrap;
    transform-origin: center top;
    transition:
      transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
      max-height 300ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 260ms ease,
      margin 300ms ease;
  }

  .defibeo-thinking-raw.phase-active {
    max-height: 32px;
    font-size: 15px;
    opacity: 1;
    transform: scale(1);
    margin-top: 6px;
    margin-bottom: 6px;
  }

  .defibeo-thinking-raw.phase-shrinking {
    max-height: 16px;
    font-size: 12px;
    opacity: 0.2;
    transform: scale(0.62);
    margin-top: 2px;
    margin-bottom: 0px;
  }

  .defibeo-thinking-raw.phase-hidden {
    max-height: 0px;
    font-size: 11px;
    opacity: 0;
    transform: scale(0.35);
    margin-top: 0px;
    margin-bottom: 0px;
    pointer-events: none;
  }

  @keyframes defibeoLogoShrinkSubtle {
    0% {
      transform: scale(1);
    }
    40% {
      transform: scale(0.955, 0.95);
    }
    78% {
      transform: scale(1.006, 1.006);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes defibeoLogoWaveOverlaySubtle {
    0% {
      transform: translateX(-115%) skewX(-18deg);
      opacity: 0.65;
    }
    85% {
      opacity: 0.65;
    }
    100% {
      transform: translateX(125%) skewX(-18deg);
      opacity: 0;
    }
  }

  .defibeo-header-logo-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    transform-origin: left center;
    will-change: transform;
  }

  .defibeo-header-logo-icon-wrap {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 16px;
    corner-shape: squircle;
  }

  .defibeo-header-logo-pill {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 45px;
    padding: 9px 18px;
    box-sizing: border-box;
    border-radius: 22px;
    corner-shape: squircle;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.2;
    color: #0b1957;
    background: transparent;
    background-color: transparent;
    border: none;
    box-shadow: none;
    white-space: nowrap;
    transition: background 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
  }

  .defibeo-header-logo-link:hover .defibeo-header-logo-pill,
  .defibeo-header-logo-link:active .defibeo-header-logo-pill,
  .defibeo-header-logo-link:focus-visible .defibeo-header-logo-pill {
    background: linear-gradient(
      180deg,
      #eef2ff 0%,
      #e0e7ff 100%
    );
    background-color: #e6ecff;
    box-shadow:
      inset 0 2.5px 3.5px rgba(255, 255, 255, 0.96),
      inset 0 -3px 4.5px rgba(118, 142, 245, 0.26),
      inset 0 0 0 1px rgba(255, 255, 255, 0.82),
      0 4px 12px -2px rgba(46, 84, 255, 0.1);
    backdrop-filter: blur(18px) saturate(180%);
    -webkit-backdrop-filter: blur(18px) saturate(180%);
  }

  .defibeo-header-logo-link:hover,
  .defibeo-header-logo-link:active {
    animation: defibeoLogoShrinkSubtle 0.46s cubic-bezier(0.22, 1, 0.36, 1) 1 forwards;
  }

  .defibeo-header-logo-link:hover .defibeo-header-logo-pill::after,
  .defibeo-header-logo-link:active .defibeo-header-logo-pill::after,
  .defibeo-header-logo-link:hover .defibeo-header-logo-icon-wrap::after,
  .defibeo-header-logo-link:active .defibeo-header-logo-icon-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 20;
    background: linear-gradient(
      90deg,
      rgba(249, 251, 253, 0) 0%,
      rgba(249, 251, 253, 0.65) 50%,
      rgba(249, 251, 253, 0) 100%
    );
    animation: defibeoLogoWaveOverlaySubtle 0.46s cubic-bezier(0.22, 1, 0.36, 1) 1 forwards;
  }

  @media (max-width: 640px) {
    .defibeo-left-header {
      flex-direction: column !important;
      align-items: stretch !important;
      gap: 12px !important;
    }
    .defibeo-header-logo-link {
      gap: 8px !important;
      align-self: flex-start !important;
    }
    .defibeo-header-logo-img {
      width: 30px !important;
      height: 30px !important;
    }
    .defibeo-header-logo-pill {
      height: 45px !important;
      padding: 9px 13px !important;
      font-size: 18px !important;
      border-radius: 22px !important;
      corner-shape: squircle;
    }
    .defibeo-header-actions {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      width: 100% !important;
      gap: 10px !important;
    }
    .defibeo-vitrine-btn-lang {
      width: 100% !important;
      height: 45px !important;
      padding: 9px 12px !important;
      font-size: 18px !important;
      border-radius: 22px !important;
      corner-shape: squircle;
      gap: 5px !important;
    }
    #defibeo-public-vitrine .defibeo-vitrine-btn-lang .material-symbols-outlined {
      font-size: 18px !important;
    }
    #btn-vitrine-open-login {
      width: 100% !important;
      height: 45px !important;
      padding: 9px 13px !important;
      font-size: 18px !important;
      border-radius: 22px !important;
      corner-shape: squircle;
    }
    #defibeo-hero-title {
      font-size: clamp(2.4rem, 8.2vw, 3.1rem) !important;
      line-height: 1.1 !important;
      margin-bottom: 22px !important;
    }
    .defibeo-ai-topic-pyramid {
      gap: 7px !important;
      padding: 0 12px !important;
    }
    .defibeo-ai-topic-cloud {
      gap: 6px !important;
    }
    .defibeo-ai-topic-pill {
      padding: 6px 12px !important;
      font-size: 12.5px !important;
    }
    .defibeo-ai-suggestion-pill {
      padding: 8px 15px;
      font-size: 17px;
    }
    .defibeo-vitrine-btn-dark {
      height: 45px !important;
      padding: 9px 18px !important;
      font-size: 18px !important;
      border-radius: 22px !important;
      corner-shape: squircle;
    }
  }

  @media (max-width: 380px) {
    .defibeo-ai-topic-pill {
      padding: 5px 10px !important;
      font-size: 11.5px !important;
    }
    .defibeo-ai-topic-cloud {
      gap: 5px !important;
    }
  }

  .defibeo-typing-cursor {
    display: inline-block;
    width: 2px;
    height: 1.05em;
    background-color: #2e54ff;
    margin-left: 3px;
    vertical-align: text-bottom;
    animation: defibeoCursorBlink 0.75s infinite;
  }

  .defibeo-ai-suggestions-scroll::-webkit-scrollbar {
    height: 0px;
    width: 0px;
  }

  .defibeo-ai-chat-scroll::-webkit-scrollbar {
    width: 5px;
  }
  .defibeo-ai-chat-scroll::-webkit-scrollbar-track {
    background: transparent;
  }
  .defibeo-ai-chat-scroll::-webkit-scrollbar-thumb {
    background: rgba(148, 163, 184, 0.35);
    border-radius: 9999px;
  }

  .defibeo-contact-input {
    width: 100%;
    border: 1px solid #dce1ea;
    border-radius: 13px;
    padding: 12px 15px;
    font-size: 17px;
    color: #000000;
    background-color: #ffffff;
    outline: none;
    transition: outline 0s;
  }

  .defibeo-contact-input:hover,
  .defibeo-contact-input:focus {
    outline: 2.5px solid #2e54ff;
    outline-offset: 2px;
  }

  .defibeo-contact-input::placeholder {
    color: #94a3b8;
  }
`;

const STRUCTURED_DATA_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Defibeo',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      url: 'https://defibeo.com',
      image: 'https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-seobanner.png',
      description:
        'Logiciel métier dédié à l’infogérance des défibrillateurs (DAE) et équipements techniques : traçabilité parc, tournées FSM, rapports GMAO, application mobile technicien et portail client.',
      brand: {
        '@type': 'Brand',
        name: 'Defibeo',
      },
      author: {
        '@type': 'Organization',
        name: 'Civilprom',
        url: 'https://defibeo.com',
      },
      offers: [
        {
          '@type': 'Offer',
          name: 'Tarif 1 — Indépendant / TPE',
          description:
            'Licence à 1 500€ TTC puis abonnement à 150€ TTC/mois (ou 1 500€ TTC/an). Jusqu’à 500 défibrillateurs et 1 utilisateur (admin/technicien).',
          price: '150',
          priceCurrency: 'EUR',
        },
        {
          '@type': 'Offer',
          name: 'Tarif 2 — Volume intermédiaire',
          description:
            'Licence à 3 000€ TTC puis abonnement à 300€ TTC/mois (ou 3 000€ TTC/an). Jusqu’à 4 000 défibrillateurs, 6 utilisateurs admin et 6 utilisateurs techniciens.',
          price: '300',
          priceCurrency: 'EUR',
        },
        {
          '@type': 'Offer',
          name: 'Tarif 3 — Volume entreprise ou groupe',
          description:
            'Licence à 6 000€ TTC puis abonnement à 600€ TTC/mois (ou 6 700€ TTC/an). Volume illimité de défibrillateurs et d’utilisateurs.',
          price: '600',
          priceCurrency: 'EUR',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Quelles fonctionnalités sont incluses dans les forfaits Defibeo ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Tous les forfaits Defibeo incluent l’intégralité des fonctionnalités de la plateforme principale ainsi que l’accès à l’application mobile pour les techniciens.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quelles sont les extensions disponibles avec Defibeo ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Deux extensions intégrées sont disponibles pour tous les forfaits : Eduxeo (Formations, Émargements, Stagiaires, Certificats) pour un coût unique de 700€ TTC, et Extincteo (FSM & GMAO pour les extincteurs) pour un coût unique de 1 000€ TTC.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quel est l’engagement des abonnements Defibeo ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Les abonnements réglés mensuellement sont soumis à un engagement contractuel minimum de 12 mois. Le paiement annuel permet de bénéficier d’une remise immédiate. Tous les tarifs s’entendent TTC.',
          },
        },
      ],
    },
  ],
};

function playSuccessConfirmationSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(587.33, now);
    osc1.frequency.setValueAtTime(880, now + 0.09);
    osc2.frequency.setValueAtTime(293.66, now);
    osc2.frequency.setValueAtTime(440, now + 0.09);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.35);
    osc2.stop(now + 0.35);
  } catch {
    // Ignore audio context restrictions
  }
}

const HERO_TYPING_PHRASES = ['les interventions', 'l’infogérance', 'la traçabilité'] as const;

export default function PublicWebsitePage({ loginUrl }: PublicWebsitePageProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('rapports-gmao');
  const [userQuestionInput, setUserQuestionInput] = useState<string>('');
  const [activePromptQuestion, setActivePromptQuestion] = useState<string | null>(null);
  const [thinkingPhase, setThinkingPhase] = useState<'idle' | 'thinking' | 'shrinking' | 'done'>('idle');
  const [typedResponse, setTypedResponse] = useState<string>('');
  const [fullTargetResponse, setFullTargetResponse] = useState<string>('');
  const [isTypingResponse, setIsTypingResponse] = useState<boolean>(false);

  // Hero title typewriter state
  const [heroPhraseIndex, setHeroPhraseIndex] = useState<number>(0);
  const [heroTypedText, setHeroTypedText] = useState<string>('');
  const [isHeroDeleting, setIsHeroDeleting] = useState<boolean>(false);

  const [billingPeriod] = useState<'mensuel' | 'annuel'>('annuel');
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('Français');

  // Contact form state
  const [contactName, setContactName] = useState<string>('');
  const [contactCompany, setContactCompany] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [contactPlan, setContactPlan] = useState<string>('Tarif 2 — Volume intermédiaire (4 000 DAE)');
  const [contactExtensions, setContactExtensions] = useState<{ eduxeo: boolean; extincteo: boolean }>({
    eduxeo: false,
    extincteo: false,
  });
  const [contactMessage, setContactMessage] = useState<string>('');
  const [isSubmittingContact, setIsSubmittingContact] = useState<boolean>(false);
  const [contactSubmittedSuccess, setContactSubmittedSuccess] = useState<boolean>(false);

  const thinkingTimerRef = useRef<number | null>(null);
  const shrinkTimerRef = useRef<number | null>(null);
  const typingIntervalRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const topicsScrollRef = useRef<HTMLDivElement | null>(null);
  const topicsDragStateRef = useRef<{
    isDown: boolean;
    hasDragged: boolean;
    startX: number;
    scrollLeft: number;
  }>({
    isDown: false,
    hasDragged: false,
    startX: 0,
    scrollLeft: 0,
  });
  const [isTopicsDragging, setIsTopicsDragging] = useState<boolean>(false);

  const resolvedLoginHref =
    loginUrl ||
    (typeof window !== 'undefined' ? `${window.location.origin}/` : '/');

  const clearAllAiTimers = useCallback(() => {
    if (thinkingTimerRef.current !== null) {
      window.clearTimeout(thinkingTimerRef.current);
      thinkingTimerRef.current = null;
    }
    if (shrinkTimerRef.current !== null) {
      window.clearTimeout(shrinkTimerRef.current);
      shrinkTimerRef.current = null;
    }
    if (typingIntervalRef.current !== null) {
      window.clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllAiTimers();
    };
  }, [clearAllAiTimers]);

  // Hero title looping typewriter effect: "les interventions" -> 3s pause -> "l’infogérance" -> 3s pause -> "la traçabilité" -> 3s pause
  useEffect(() => {
    const currentFullPhrase = HERO_TYPING_PHRASES[heroPhraseIndex];

    let timeoutId: number;

    if (!isHeroDeleting && heroTypedText.length < currentFullPhrase.length) {
      timeoutId = window.setTimeout(() => {
        setHeroTypedText(currentFullPhrase.slice(0, heroTypedText.length + 1));
      }, 55);
    } else if (!isHeroDeleting && heroTypedText.length === currentFullPhrase.length) {
      timeoutId = window.setTimeout(() => {
        setIsHeroDeleting(true);
      }, 3000);
    } else if (isHeroDeleting && heroTypedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setHeroTypedText(currentFullPhrase.slice(0, heroTypedText.length - 1));
      }, 28);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsHeroDeleting(false);
        setHeroPhraseIndex((prev) => (prev + 1) % HERO_TYPING_PHRASES.length);
      }, 160);
    }

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [heroPhraseIndex, heroTypedText, isHeroDeleting]);

  // Trigger an AI question -> "Réflexion…" -> Shrink "Réflexion…" -> Typewriter response
  const askAiQuestion = useCallback(
    (questionText: string, explicitAnswer?: string, explicitTopicId?: string) => {
      const trimmed = questionText.trim();
      if (!trimmed) return;

      clearAllAiTimers();

      const resolved = explicitAnswer
        ? { answer: explicitAnswer, topicId: explicitTopicId || selectedTopicId }
        : buildSimulatedAiResponse(trimmed);

      if (explicitTopicId) {
        setSelectedTopicId(explicitTopicId);
      } else if (resolved.topicId) {
        setSelectedTopicId(resolved.topicId);
      }

      setActivePromptQuestion(trimmed);
      setTypedResponse('');
      setFullTargetResponse(resolved.answer);
      setIsTypingResponse(false);
      setThinkingPhase('thinking');

      // Step 1: Think for 680ms, then trigger shrink animation on "Réflexion…"
      thinkingTimerRef.current = window.setTimeout(() => {
        setThinkingPhase('shrinking');

        // Step 2: After 290ms of shrinking "Réflexion…", hide it and start typing the response
        shrinkTimerRef.current = window.setTimeout(() => {
          setThinkingPhase('done');
          setIsTypingResponse(true);

          const target = resolved.answer;
          let charIndex = 0;

          typingIntervalRef.current = window.setInterval(() => {
            charIndex = Math.min(target.length, charIndex + 3);
            setTypedResponse(target.slice(0, charIndex));

            if (charIndex >= target.length) {
              if (typingIntervalRef.current !== null) {
                window.clearInterval(typingIntervalRef.current);
                typingIntervalRef.current = null;
              }
              setIsTypingResponse(false);
            }
          }, 16);
        }, 290);
      }, 680);
    },
    [clearAllAiTimers, selectedTopicId]
  );

  const handleSelectTopicTag = useCallback(
    (topic: AiTopicTag) => {
      if (topicsDragStateRef.current.hasDragged) {
        return;
      }
      setSelectedTopicId(topic.id);
      askAiQuestion(topic.defaultQuestion, topic.answer, topic.id);
    },
    [askAiQuestion]
  );

  // Click-and-drag horizontal scroll for desktop mouse on the topics bar
  const handleTopicsMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !topicsScrollRef.current) return;
    topicsDragStateRef.current = {
      isDown: true,
      hasDragged: false,
      startX: e.clientX,
      scrollLeft: topicsScrollRef.current.scrollLeft,
    };
  }, []);

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      const drag = topicsDragStateRef.current;
      if (!drag.isDown || !topicsScrollRef.current) return;

      const dx = e.clientX - drag.startX;
      if (!drag.hasDragged && Math.abs(dx) > 4) {
        drag.hasDragged = true;
        setIsTopicsDragging(true);
      }

      if (drag.hasDragged) {
        e.preventDefault();
        topicsScrollRef.current.scrollLeft = drag.scrollLeft - dx;
      }
    };

    const handleWindowMouseUp = () => {
      if (!topicsDragStateRef.current.isDown) return;
      topicsDragStateRef.current.isDown = false;
      setIsTopicsDragging(false);
      // Reset hasDragged after the click event cycle completes
      window.setTimeout(() => {
        topicsDragStateRef.current.hasDragged = false;
      }, 0);
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, []);

  const handleTopicsClickCapture = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (topicsDragStateRef.current.hasDragged) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  const handleResetAiConversation = useCallback(() => {
    clearAllAiTimers();
    setActivePromptQuestion(null);
    setTypedResponse('');
    setFullTargetResponse('');
    setIsTypingResponse(false);
    setThinkingPhase('idle');
    setUserQuestionInput('');
  }, [clearAllAiTimers]);

  const handleQuestionFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestionInput.trim()) return;
    const q = userQuestionInput.trim();
    setUserQuestionInput('');
    askAiQuestion(q);
  };

  // Natural SEO head tags injection (title, description, robots index/follow, canonical, OpenGraph, Twitter)
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const prevTitle = document.title;
    const seoTitle = 'Defibeo — Logiciel GMAO, FSM & Infogérance de Défibrillateurs (DAE)';
    const seoDescription =
      'Découvrez Defibeo, le logiciel tout-en-un pour l’infogérance de défibrillateurs (DAE), la planification de tournées FSM, la GMAO et l’application mobile technicien. Consultez nos fonctionnalités et tarifs.';
    const seoImage = 'https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-seobanner.png';
    const canonicalHref =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://defibeo.com/publicwebsite';

    document.title = seoTitle;

    const upsertMeta = (attrName: 'name' | 'property', attrValue: string, content: string) => {
      let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', seoDescription);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
    upsertMeta('name', 'keywords', 'Defibeo, logiciel défibrillateur, GMAO DAE, FSM maintenance, infogérance DAE, GéoDAE, Atlasanté, Eduxeo, Extincteo, Civilprom');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Defibeo');
    upsertMeta('property', 'og:title', seoTitle);
    upsertMeta('property', 'og:description', seoDescription);
    upsertMeta('property', 'og:image', seoImage);
    upsertMeta('property', 'og:url', canonicalHref);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seoTitle);
    upsertMeta('name', 'twitter:description', seoDescription);
    upsertMeta('name', 'twitter:image', seoImage);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);

    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Keyboard shortcut: Escape closes contact modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isContactOpen && e.key === 'Escape') {
        setIsContactOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isContactOpen]);

  const currentTopic = AI_TOPICS.find((t) => t.id === selectedTopicId) || AI_TOPICS[0];
  const activeSuggestionPills = activePromptQuestion
    ? currentTopic.suggestions
    : INITIAL_SUGGESTION_PILLS;

  const isContactFormValid =
    contactName.trim().length > 0 &&
    contactEmail.trim().includes('@') &&
    contactMessage.trim().length > 0;

  /**
   * SENDER AUTONOME POUR LE FORMULAIRE DE CONTACT (/publicwebsite)
   * Conçu pour fonctionner immédiatement ET après dissociation dans un nouveau dépôt Git/projet indépendant :
   * 1. Tente d'abord la route backend dédiée `/api/publicwebsite/contact` (si un serveur Node/Express est présent).
   * 2. Tente ensuite `/api/send-email` en fallback serveur.
   * 3. Si aucun backend Node n'est présent dans le nouveau projet Git (ex: déploiement statique Vite/Vercel/Netlify),
   *    envoie directement l'email via le webhook Google Apps Script autonome en mode `no-cors` (`text/plain;charset=utf-8`).
   */
  const sendPublicWebsiteContactEmail = useCallback(
    async (lead: {
      name: string;
      company: string;
      email: string;
      phone: string;
      message: string;
      language: string;
      createdAt: string;
    }): Promise<boolean> => {
      const envObj = (typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: Record<string, string> }).env) || {};
      const appsScriptUrl =
        (envObj.VITE_PUBLIC_CONTACT_SENDER_URL || envObj.VITE_APPS_SCRIPT_URL || '').trim() ||
        'https://script.google.com/macros/s/AKfycbzx6ElCSC7A5dWvE5fdBJMAQOmYbsnjVs1ttQ0g9ktrJtln7ei9Pl3Em3ine99CrI0/exec';

      const escHtml = (val: string) =>
        String(val || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');

      const subject = `Defibeo Website : Nouvelle demande de contact — ${lead.name}${lead.company ? ` (${lead.company})` : ''}`;
      const plainBody = [
        'Nouvelle demande reçue depuis le formulaire de contact Defibeo (/publicwebsite) :',
        '',
        `• Nom et prénom : ${lead.name}`,
        `• Entreprise : ${lead.company || 'Non renseignée'}`,
        `• Email professionnel : ${lead.email}`,
        `• Téléphone : ${lead.phone || 'Non renseigné'}`,
        `• Langue : ${lead.language}`,
        '',
        'Message :',
        lead.message,
      ].join('\n');

      const htmlBody = `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
  <h2 style="margin: 0 0 14px 0; font-size: 20px; color: #0f172a;">Nouvelle demande de contact — Defibeo</h2>
  <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; background: #f8fafc; border-radius: 12px; padding: 12px;">
    <tr><td style="padding: 6px 12px; font-weight: 700; width: 170px;">Nom et prénom :</td><td style="padding: 6px 12px;">${escHtml(lead.name)}</td></tr>
    <tr><td style="padding: 6px 12px; font-weight: 700;">Entreprise :</td><td style="padding: 6px 12px;">${escHtml(lead.company || 'Non renseignée')}</td></tr>
    <tr><td style="padding: 6px 12px; font-weight: 700;">Email professionnel :</td><td style="padding: 6px 12px;"><a href="mailto:${escHtml(lead.email)}" style="color: #2e54ff;">${escHtml(lead.email)}</a></td></tr>
    <tr><td style="padding: 6px 12px; font-weight: 700;">Téléphone :</td><td style="padding: 6px 12px;">${escHtml(lead.phone || 'Non renseigné')}</td></tr>
    <tr><td style="padding: 6px 12px; font-weight: 700;">Langue :</td><td style="padding: 6px 12px;">${escHtml(lead.language)}</td></tr>
  </table>
  <div style="font-weight: 700; margin-bottom: 6px;">Message :</div>
  <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; white-space: pre-wrap;">${escHtml(lead.message).replace(/\r?\n/g, '<br/>')}</div>
</div>`;

      const senderDisplayName = 'Defibeo Website';
      const emailPayload = {
        to: 'contact@defibeo.com, defibeo@gmail.com',
        subject,
        body: plainBody,
        htmlBody,
        replyTo: lead.email,
        name: senderDisplayName,
        senderName: senderDisplayName,
        fromName: senderDisplayName,
        displayName: senderDisplayName,
        nomCommercial: senderDisplayName,
        companyName: senderDisplayName,
        isSystemAuthEmail: true,
        skipTenantFooter: true,
        scriptUrl: appsScriptUrl,
        options: {
          name: senderDisplayName,
          replyTo: lead.email,
          htmlBody,
        },
      };

      // 1. Tentative via l'endpoint dédié `/api/publicwebsite/contact`
      try {
        const res1 = await fetch('/api/publicwebsite/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...lead, scriptUrl: appsScriptUrl }),
        });
        if (res1.ok) {
          return true;
        }
      } catch {
        // Continue vers le fallback suivant
      }

      // 2. Tentative via `/api/send-email`
      try {
        const res2 = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(emailPayload),
        });
        if (res2.ok) {
          return true;
        }
      } catch {
        // Continue vers le sender client direct
      }

      // 3. Sender autonome direct vers Google Apps Script (fonctionne même sans backend Node après extraction Git)
      try {
        await fetch(appsScriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(emailPayload),
        });
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isContactFormValid || isSubmittingContact) return;
    setIsSubmittingContact(true);

    try {
      const payload = {
        name: contactName.trim(),
        company: contactCompany.trim(),
        email: contactEmail.trim(),
        phone: contactPhone.trim(),
        message: contactMessage.trim(),
        language: selectedLanguage,
        createdAt: new Date().toISOString(),
      };

      try {
        const existingRaw = localStorage.getItem('defibeo_public_website_leads');
        const list = existingRaw ? JSON.parse(existingRaw) : [];
        if (Array.isArray(list)) {
          list.unshift(payload);
          localStorage.setItem('defibeo_public_website_leads', JSON.stringify(list.slice(0, 50)));
        }
      } catch {
        // Ignore storage errors
      }

      await sendPublicWebsiteContactEmail(payload);
      playSuccessConfirmationSound();
      setContactSubmittedSuccess(true);
      setContactName('');
      setContactCompany('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  return (
    <main
      id="defibeo-public-vitrine"
      aria-label="Présentation officielle et tarifs du logiciel Defibeo"
    >
      {/* Styles et @font-face intégrés pour extraction autonome dans un autre dépôt Git */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=translate"
      />
      <style>{STANDALONE_FONT_AND_LAYOUT_CSS}</style>

      {/* Données structurées Schema.org JSON-LD pour le référencement naturel (SEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA_JSON_LD) }}
      />

      {/* ===================================================================== */}
      {/* COLONNE GAUCHE : LOGO, HERO TITLE, CTAS, COLONNES SVG & WHITE ICON    */}
      {/* ===================================================================== */}
      <section
        id="defibeo-vitrine-left"
        aria-labelledby="defibeo-hero-title"
        style={{
          backgroundColor: '#f9fbfd',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px clamp(20px, 3.8vw, 52px) 22px',
          overflow: 'hidden',
        }}
      >
        {/* Logo en haut à gauche + Sélecteur de langue & Bouton Connexion en haut à droite */}
        <header
          className="defibeo-left-header"
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            width: '100%',
            flexShrink: 0,
          }}
        >
          <a
            href="/"
            aria-label="Logiciel Defibeo — Accueil"
            className="defibeo-header-logo-link"
            style={{
              flexShrink: 0,
            }}
          >
            <span className="defibeo-header-logo-icon-wrap">
              <img
                src="https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-iconlogo.svg"
                alt="Icône Defibeo"
                referrerPolicy="no-referrer"
                className="defibeo-header-logo-img"
                style={{
                  width: '38px',
                  height: '38px',
                  objectFit: 'contain',
                  flexShrink: 0,
                  pointerEvents: 'none',
                  display: 'block',
                }}
              />
            </span>
            <span className="defibeo-header-logo-pill">Logiciel Defibeo</span>
          </a>

          <div
            className="defibeo-header-actions"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0,
            }}
          >
            <div className="defibeo-vitrine-btn-lang">
              <span className="material-symbols-outlined" aria-hidden="true">
                translate
              </span>
              <span>{selectedLanguage}</span>
              <select
                aria-label="Choisir la langue"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer',
                  appearance: 'none',
                }}
              >
                <option value="Français">Français</option>
                <option value="English">English</option>
                <option value="Deutsch">Deutsch</option>
                <option value="Português">Português</option>
                <option value="Español">Español</option>
              </select>
            </div>

            <a
              href={resolvedLoginHref}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-vitrine-open-login"
              className="defibeo-vitrine-btn-primary defibeo-vitrine-left-focusable"
              aria-label="Connexion au logiciel Defibeo dans un nouvel onglet"
            >
              <span>Connexion</span>
            </a>
          </div>
        </header>

        {/* Corps principal Gauche : Big Title & bouton Nous contacter */}
        <div
          className="defibeo-left-hero-body"
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: '720px',
            margin: 'auto 0',
            paddingBottom: '120px',
          }}
        >
          <h1
            id="defibeo-hero-title"
            style={{
              fontSize: 'clamp(2.85rem, 4.75vw, 4.65rem)',
              lineHeight: 1.08,
              fontWeight: 700,
              color: '#000000',
              margin: '0 0 28px 0',
              letterSpacing: '-0.028em',
            }}
          >
            Logiciel métier leader pour{' '}
            <span>
              <span
                style={{
                  backgroundImage: 'linear-gradient(90deg, #2e54ff 0%, #06b6d4 52%, #10b981 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                {heroTypedText}
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '0.92em',
                  background: 'linear-gradient(180deg, #2e54ff 0%, #10b981 100%)',
                  marginLeft: '2px',
                  marginRight: '1px',
                  verticalAlign: '-0.08em',
                  animation: 'defibeoCursorBlink 0.75s infinite',
                }}
              />
            </span>{' '}
            des défibrillateurs.
          </h1>

          {/* Bouton d'action principal : Nous contacter */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <button
              type="button"
              id="btn-vitrine-open-contact"
              onClick={() => {
                setContactSubmittedSuccess(false);
                setIsContactOpen(true);
              }}
              className="defibeo-vitrine-btn-dark defibeo-vitrine-left-focusable"
            >
              <span>Nous contacter</span>
            </button>
          </div>
        </div>

        {/* Illustration SVG en bas : Colonnes de colonnes prismatiques */}
        <div
          aria-hidden="true"
          className="defibeo-left-columns-svg"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '46%',
            minHeight: '240px',
            maxHeight: '420px',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 2,
          }}
        >
          <svg
            viewBox="0 0 1200 440"
            preserveAspectRatio="none"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
            }}
          >
            <defs>
              <linearGradient id="defibeo-col-g0" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="22%" stopColor="#fef08a" stopOpacity="0.65" />
                <stop offset="52%" stopColor="#fde047" stopOpacity="0.92" />
                <stop offset="76%" stopColor="#2dd4bf" stopOpacity="0.96" />
                <stop offset="91%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0051ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="18%" stopColor="#fef9c3" stopOpacity="0.45" />
                <stop offset="44%" stopColor="#fef08a" stopOpacity="0.88" />
                <stop offset="68%" stopColor="#34d399" stopOpacity="0.95" />
                <stop offset="86%" stopColor="#00b4d8" stopOpacity="1" />
                <stop offset="100%" stopColor="#0055ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="14%" stopColor="#bbf7d0" stopOpacity="0.45" />
                <stop offset="34%" stopColor="#4ade80" stopOpacity="0.88" />
                <stop offset="58%" stopColor="#2dd4bf" stopOpacity="0.96" />
                <stop offset="84%" stopColor="#0096c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0066ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="8%" stopColor="#dcfce7" stopOpacity="0.55" />
                <stop offset="22%" stopColor="#4ade80" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#10b981" stopOpacity="0.98" />
                <stop offset="78%" stopColor="#06b6d4" stopOpacity="1" />
                <stop offset="90%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#005eff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g4" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="20%" stopColor="#ecfccb" stopOpacity="0.5" />
                <stop offset="46%" stopColor="#86efac" stopOpacity="0.88" />
                <stop offset="70%" stopColor="#22d3ee" stopOpacity="0.96" />
                <stop offset="88%" stopColor="#0077b6" stopOpacity="1" />
                <stop offset="100%" stopColor="#0044ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g5" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="26%" stopColor="#fef9c3" stopOpacity="0.6" />
                <stop offset="52%" stopColor="#bbf7d0" stopOpacity="0.85" />
                <stop offset="72%" stopColor="#06b6d4" stopOpacity="0.96" />
                <stop offset="87%" stopColor="#0066ff" stopOpacity="1" />
                <stop offset="100%" stopColor="#0088ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g6" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="22%" stopColor="#fef08a" stopOpacity="0.55" />
                <stop offset="46%" stopColor="#6ee7b7" stopOpacity="0.9" />
                <stop offset="68%" stopColor="#00b4d8" stopOpacity="0.98" />
                <stop offset="86%" stopColor="#0055ff" stopOpacity="1" />
                <stop offset="100%" stopColor="#0077ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g7" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="15%" stopColor="#d9f99d" stopOpacity="0.55" />
                <stop offset="36%" stopColor="#4ade80" stopOpacity="0.94" />
                <stop offset="62%" stopColor="#14b8a6" stopOpacity="0.98" />
                <stop offset="84%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0051ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g8" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="20%" stopColor="#dcfce7" stopOpacity="0.5" />
                <stop offset="44%" stopColor="#34d399" stopOpacity="0.92" />
                <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.98" />
                <stop offset="88%" stopColor="#0077b6" stopOpacity="1" />
                <stop offset="100%" stopColor="#0048ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g9" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="30%" stopColor="#fef9c3" stopOpacity="0.55" />
                <stop offset="56%" stopColor="#6ee7b7" stopOpacity="0.88" />
                <stop offset="78%" stopColor="#0096c7" stopOpacity="0.98" />
                <stop offset="92%" stopColor="#0055ff" stopOpacity="1" />
                <stop offset="100%" stopColor="#003cff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g10" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="34%" stopColor="#fef08a" stopOpacity="0.62" />
                <stop offset="60%" stopColor="#5eead4" stopOpacity="0.9" />
                <stop offset="82%" stopColor="#0284c7" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#0044ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g11" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="28%" stopColor="#fef08a" stopOpacity="0.68" />
                <stop offset="54%" stopColor="#34d399" stopOpacity="0.9" />
                <stop offset="78%" stopColor="#00b4d8" stopOpacity="0.98" />
                <stop offset="92%" stopColor="#0066ff" stopOpacity="1" />
                <stop offset="100%" stopColor="#0048ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g12" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="24%" stopColor="#fef08a" stopOpacity="0.72" />
                <stop offset="50%" stopColor="#6ee7b7" stopOpacity="0.92" />
                <stop offset="74%" stopColor="#06b6d4" stopOpacity="0.98" />
                <stop offset="90%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0055ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g13" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="18%" stopColor="#ecfccb" stopOpacity="0.6" />
                <stop offset="42%" stopColor="#86efac" stopOpacity="0.9" />
                <stop offset="68%" stopColor="#2dd4bf" stopOpacity="0.96" />
                <stop offset="88%" stopColor="#0077b6" stopOpacity="1" />
                <stop offset="100%" stopColor="#0066ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g14" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="8%" stopColor="#dcfce7" stopOpacity="0.58" />
                <stop offset="22%" stopColor="#4ade80" stopOpacity="0.96" />
                <stop offset="38%" stopColor="#10b981" stopOpacity="0.98" />
                <stop offset="78%" stopColor="#06b6d4" stopOpacity="1" />
                <stop offset="91%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#005eff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g15" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="16%" stopColor="#d9f99d" stopOpacity="0.55" />
                <stop offset="38%" stopColor="#4ade80" stopOpacity="0.92" />
                <stop offset="64%" stopColor="#2dd4bf" stopOpacity="0.96" />
                <stop offset="86%" stopColor="#0096c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0051ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g16" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="20%" stopColor="#fef08a" stopOpacity="0.7" />
                <stop offset="46%" stopColor="#fde047" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#2dd4bf" stopOpacity="0.96" />
                <stop offset="88%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0048ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g17" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="16%" stopColor="#fef08a" stopOpacity="0.75" />
                <stop offset="42%" stopColor="#a3e635" stopOpacity="0.9" />
                <stop offset="68%" stopColor="#14b8a6" stopOpacity="0.96" />
                <stop offset="86%" stopColor="#0077b6" stopOpacity="1" />
                <stop offset="100%" stopColor="#0055ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g18" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="12%" stopColor="#d9f99d" stopOpacity="0.62" />
                <stop offset="34%" stopColor="#4ade80" stopOpacity="0.92" />
                <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.98" />
                <stop offset="84%" stopColor="#0284c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#005eff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-col-g19" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fbfd" stopOpacity="0" />
                <stop offset="18%" stopColor="#ecfccb" stopOpacity="0.58" />
                <stop offset="42%" stopColor="#6ee7b7" stopOpacity="0.9" />
                <stop offset="68%" stopColor="#22d3ee" stopOpacity="0.96" />
                <stop offset="88%" stopColor="#0096c7" stopOpacity="1" />
                <stop offset="100%" stopColor="#0066ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-inner-pillar-cyan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.92" />
                <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-inner-pillar-blue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0077ff" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0044ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="defibeo-inner-pillar-soft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5eead4" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="60.5" height="440" fill="url(#defibeo-col-g0)" />
            <rect x="60" y="0" width="60.5" height="440" fill="url(#defibeo-col-g1)" />
            <rect x="120" y="0" width="60.5" height="440" fill="url(#defibeo-col-g2)" />
            <rect x="180" y="0" width="60.5" height="440" fill="url(#defibeo-col-g3)" />
            <rect x="240" y="0" width="60.5" height="440" fill="url(#defibeo-col-g4)" />
            <rect x="300" y="0" width="60.5" height="440" fill="url(#defibeo-col-g5)" />
            <rect x="360" y="0" width="60.5" height="440" fill="url(#defibeo-col-g6)" />
            <rect x="420" y="0" width="60.5" height="440" fill="url(#defibeo-col-g7)" />
            <rect x="480" y="0" width="60.5" height="440" fill="url(#defibeo-col-g8)" />
            <rect x="540" y="0" width="60.5" height="440" fill="url(#defibeo-col-g9)" />
            <rect x="600" y="0" width="60.5" height="440" fill="url(#defibeo-col-g10)" />
            <rect x="660" y="0" width="60.5" height="440" fill="url(#defibeo-col-g11)" />
            <rect x="720" y="0" width="60.5" height="440" fill="url(#defibeo-col-g12)" />
            <rect x="780" y="0" width="60.5" height="440" fill="url(#defibeo-col-g13)" />
            <rect x="840" y="0" width="60.5" height="440" fill="url(#defibeo-col-g14)" />
            <rect x="900" y="0" width="60.5" height="440" fill="url(#defibeo-col-g15)" />
            <rect x="960" y="0" width="60.5" height="440" fill="url(#defibeo-col-g16)" />
            <rect x="1020" y="0" width="60.5" height="440" fill="url(#defibeo-col-g17)" />
            <rect x="1080" y="0" width="60.5" height="440" fill="url(#defibeo-col-g18)" />
            <rect x="1140" y="0" width="60" height="440" fill="url(#defibeo-col-g19)" />

            <rect x="180" y="152" width="60" height="288" fill="url(#defibeo-inner-pillar-cyan)" opacity="0.88" />
            <rect x="180" y="392" width="60" height="48" fill="url(#defibeo-inner-pillar-blue)" opacity="0.92" />

            <rect x="300" y="376" width="60" height="64" fill="url(#defibeo-inner-pillar-blue)" opacity="0.85" />
            <rect x="360" y="396" width="60" height="44" fill="url(#defibeo-inner-pillar-blue)" opacity="0.9" />

            <rect x="420" y="218" width="60" height="222" fill="url(#defibeo-inner-pillar-soft)" opacity="0.65" />
            <rect x="480" y="246" width="60" height="194" fill="url(#defibeo-inner-pillar-soft)" opacity="0.55" />

            <rect x="780" y="394" width="60" height="46" fill="url(#defibeo-inner-pillar-blue)" opacity="0.82" />

            <rect x="840" y="150" width="60" height="290" fill="url(#defibeo-inner-pillar-cyan)" opacity="0.88" />
            <rect x="840" y="392" width="60" height="48" fill="url(#defibeo-inner-pillar-blue)" opacity="0.92" />

            <rect x="1080" y="204" width="60" height="236" fill="url(#defibeo-inner-pillar-soft)" opacity="0.7" />
            <rect x="1080" y="394" width="60" height="46" fill="url(#defibeo-inner-pillar-blue)" opacity="0.88" />
          </svg>
        </div>

        {/* Pied de colonne Gauche : Copyright */}
        <footer
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              fontSize: '12px',
              color: '#ffffff',
              opacity: 0.6,
              textShadow: 'none',
              boxShadow: 'none',
            }}
          >
            <span>© 2026 Defibeo. Une solution éditée par Deroesch. Tous droits réservés.</span>
            <span>Glasgow, G2 7JS, United Kingdom</span>
          </div>
        </footer>
      </section>

      {/* ===================================================================== */}
      {/* COLONNE DROITE : ASSISTANT IA DEFIBEO                                 */}
      {/* ===================================================================== */}
      <section
        id="defibeo-vitrine-right"
        aria-label="Assistant IA interactif Defibeo — Questions et fonctionnalités"
        style={{
          position: 'relative',
          backgroundColor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '0 0 18px 0',
          color: '#0f172a',
          borderLeft: '1px solid rgba(220, 225, 234, 0.65)',
          overflow: 'hidden',
        }}
      >
        {/* Gradient supérieur animé lentement, mixant bleu/cyan, vert émeraude/menthe et jaune doux en transparence */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '56%',
            pointerEvents: 'none',
            zIndex: 1,
            overflow: 'hidden',
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.78) 42%, rgba(0, 0, 0, 0.25) 74%, rgba(0, 0, 0, 0) 100%)',
            maskImage:
              'linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.78) 42%, rgba(0, 0, 0, 0.25) 74%, rgba(0, 0, 0, 0) 100%)',
          }}
        >
          {/* Base mesh fluide très transparente */}
          <div
            className="defibeo-right-top-ambient-mesh"
            style={{
              position: 'absolute',
              inset: 0,
            }}
          />

          {/* Nuage 1 : Bleu / Cyan / Turquoise (#1b8ef8, #06b6d4, #2dd4bf) */}
          <div
            className="defibeo-right-top-blob-blue"
            style={{
              position: 'absolute',
              top: '-28%',
              left: '-12%',
              width: '72%',
              height: '95%',
              borderRadius: '9999px',
              background:
                'radial-gradient(circle at 50% 42%, rgba(27, 142, 248, 0.24) 0%, rgba(6, 182, 212, 0.17) 42%, rgba(45, 212, 191, 0.08) 68%, rgba(255, 255, 255, 0) 85%)',
              filter: 'blur(26px)',
            }}
          />

          {/* Nuage 2 : Vert émeraude & menthe de l'illustration (#4ade80, #34d399, #2dd4bf) */}
          <div
            className="defibeo-right-top-blob-green"
            style={{
              position: 'absolute',
              top: '-24%',
              right: '-10%',
              width: '74%',
              height: '92%',
              borderRadius: '9999px',
              background:
                'radial-gradient(circle at 52% 40%, rgba(74, 222, 128, 0.23) 0%, rgba(52, 211, 153, 0.18) 44%, rgba(45, 212, 191, 0.10) 68%, rgba(255, 255, 255, 0) 86%)',
              filter: 'blur(28px)',
            }}
          />

          {/* Nuage 3 : Jaune lumineux & citron doux de l'illustration (#fde047, #fef08a, #d9f99d) */}
          <div
            className="defibeo-right-top-blob-yellow"
            style={{
              position: 'absolute',
              top: '-30%',
              left: '20%',
              width: '66%',
              height: '88%',
              borderRadius: '9999px',
              background:
                'radial-gradient(circle at 50% 38%, rgba(253, 224, 71, 0.25) 0%, rgba(254, 240, 138, 0.19) 45%, rgba(134, 239, 172, 0.10) 70%, rgba(255, 255, 255, 0) 88%)',
              filter: 'blur(26px)',
            }}
          />
        </div>

        {/* Halo lumineux doux derrière la sphère centrale */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '32%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '480px',
            height: '480px',
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(132, 204, 255, 0.18) 0%, rgba(110, 231, 183, 0.09) 46%, rgba(255, 255, 255, 0) 72%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* 1. ZONE CENTRALE : ROND DE RÉFLEXION IRIDESCENT + TEXTE BRUT "Réflexion…" + QUESTION / RÉPONSE */}
        <div
          className="defibeo-ai-chat-scroll"
          style={{
            position: 'relative',
            zIndex: 10,
            flex: '1 1 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            margin: '0 auto',
            overflowY: 'auto',
            padding: '28px clamp(18px, 2.6vw, 36px) 12px',
          }}
        >
          <div
            style={{
              margin: 'auto 0',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Le rond au milieu de réflexion (Orbe 3D SVG 100% circulaire sans artefact carré iOS Safari + texte brut Réflexion… dessous) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: activePromptQuestion ? '12px' : '20px',
                transition: 'margin 280ms ease',
                flexShrink: 0,
              }}
            >
              <div
                className={`defibeo-ai-orb-wrapper ${
                  thinkingPhase === 'thinking' || thinkingPhase === 'shrinking' ? 'is-thinking' : ''
                }`}
                style={{
                  position: 'relative',
                  width: activePromptQuestion ? '76px' : '96px',
                  height: activePromptQuestion ? '76px' : '96px',
                  borderRadius: '9999px',
                  transition: 'width 320ms cubic-bezier(0.22, 1, 0.36, 1), height 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                  flexShrink: 0,
                }}
              >
                <svg
                  viewBox="0 0 120 120"
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    overflow: 'visible',
                  }}
                  aria-hidden="true"
                >
                  <defs>
                    <clipPath id="defibeo-orb-circle-clip">
                      <circle cx="60" cy="60" r="56" />
                    </clipPath>

                    <radialGradient id="defibeo-orb-base-grad" cx="32%" cy="26%" r="74%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="22%" stopColor="#7dd3fc" />
                      <stop offset="52%" stopColor="#2589ff" />
                      <stop offset="76%" stopColor="#3b5bdb" />
                      <stop offset="96%" stopColor="#ec4899" />
                    </radialGradient>

                    <radialGradient id="defibeo-orb-pink-glow" cx="72%" cy="78%" r="52%">
                      <stop offset="0%" stopColor="#fbcfe8" stopOpacity="0.92" />
                      <stop offset="55%" stopColor="#7dd3fc" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#2589ff" stopOpacity="0" />
                    </radialGradient>

                    <radialGradient id="defibeo-orb-cyan-swirl" cx="28%" cy="68%" r="55%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#a855f7" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>

                    <linearGradient id="defibeo-orb-spec-top" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
                    </linearGradient>

                    <radialGradient id="defibeo-orb-rim-light" cx="50%" cy="50%" r="50%">
                      <stop offset="78%" stopColor="#ffffff" stopOpacity="0" />
                      <stop offset="94%" stopColor="#bae6fd" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
                    </radialGradient>
                  </defs>

                  <g clipPath="url(#defibeo-orb-circle-clip)">
                    {/* Base de la sphère 3D */}
                    <circle cx="60" cy="60" r="56" fill="url(#defibeo-orb-base-grad)" />

                    {/* Reflets iridescents internes en rotation (strictement découpés dans le cercle SVG) */}
                    <g
                      className="defibeo-ai-orb-inner-swirl"
                      style={{ transformOrigin: '60px 60px' }}
                    >
                      <ellipse cx="60" cy="60" rx="56" ry="56" fill="url(#defibeo-orb-cyan-swirl)" />
                      <ellipse cx="76" cy="82" rx="36" ry="24" fill="url(#defibeo-orb-pink-glow)" transform="rotate(-18 76 82)" />
                    </g>

                    {/* Rebond lumineux inférieur droit rose/cyan */}
                    <ellipse cx="74" cy="84" rx="32" ry="21" fill="url(#defibeo-orb-pink-glow)" />

                    {/* Bulle de verre spéculaire supérieure gauche */}
                    <ellipse
                      cx="44"
                      cy="28"
                      rx="22"
                      ry="12"
                      fill="url(#defibeo-orb-spec-top)"
                      transform="rotate(-24 44 28)"
                    />

                    {/* Anneau lumineux interne de verre */}
                    <circle cx="60" cy="60" r="56" fill="url(#defibeo-orb-rim-light)" />
                  </g>
                </svg>
              </div>

              {/* Reflet au sol sous la sphère (sans filter:blur pour éviter tout rectangle sur iOS WebKit) */}
              <div
                aria-hidden="true"
                style={{
                  width: activePromptQuestion ? '68px' : '86px',
                  height: activePromptQuestion ? '18px' : '24px',
                  marginTop: '3px',
                  borderRadius: '9999px',
                  background:
                    'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.34) 0%, rgba(147, 197, 253, 0.16) 46%, rgba(255, 255, 255, 0) 74%)',
                  transition: 'width 320ms ease, height 320ms ease',
                }}
              />

              {/* Texte brut "Réflexion…" directement sous le rond animé avec effet de shrink */}
              <span
                aria-live="polite"
                className={`defibeo-thinking-raw ${
                  thinkingPhase === 'thinking'
                    ? 'phase-active'
                    : thinkingPhase === 'shrinking'
                    ? 'phase-shrinking'
                    : 'phase-hidden'
                }`}
              >
                Réflexion…
              </span>
            </div>

          {/* État initial (aucune question posée) : Titre et sous-titre au centre */}
          {!activePromptQuestion ? (
            <div
              style={{
                textAlign: 'center',
                maxWidth: '470px',
                padding: '0 8px',
              }}
            >
              <h2
                style={{
                  fontSize: 'clamp(1.6rem, 2.4vw, 2.15rem)',
                  lineHeight: 1.24,
                  letterSpacing: '-0.025em',
                  margin: '0 0 10px 0',
                  fontWeight: 700,
                  color: '#0f172a',
                  textWrap: 'balance',
                }}
              >
                Votre question à Defibeo
              </h2>
              <p
                style={{
                  fontSize: '15px',
                  color: '#64748b',
                  margin: 0,
                  lineHeight: 1.45,
                }}
              >
                Sélectionnez un sujet ou posez directement votre question sur les fonctionnalités et capacités du logiciel Defibeo.
              </p>
            </div>
          ) : (
            /* État conversation active : Question posée + Réponse en Typing */
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {/* Question posée par le visiteur */}
              <div
                style={{
                  textAlign: 'center',
                  marginBottom: '12px',
                  maxWidth: '580px',
                }}
              >
                <h2
                  style={{
                    fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)',
                    lineHeight: 1.28,
                    fontWeight: 700,
                    color: '#0f172a',
                    margin: 0,
                    letterSpacing: '-0.015em',
                  }}
                >
                  {activePromptQuestion}
                </h2>
              </div>

              {/* Carte de réponse avec apparition progressive en Typing */}
              {(thinkingPhase === 'done' || typedResponse.length > 0) && (
                <div
                  style={{
                    width: '100%',
                    backgroundColor: '#f8fafc',
                    borderRadius: '22px',
                    padding: '18px 20px',
                    boxShadow: '0 12px 32px -12px rgba(15, 23, 42, 0.07)',
                    color: '#0f172a',
                    fontSize: '15.5px',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-line',
                    textAlign: 'left',
                  }}
                >
                  <div>
                    {typedResponse}
                    {isTypingResponse && <span className="defibeo-typing-cursor" aria-hidden="true" />}
                  </div>

                  {/* Bouton Nouvelle question en full-width avec background #000 */}
                  {!isTypingResponse && typedResponse.length > 0 && typedResponse.length >= fullTargetResponse.length && (
                    <div
                      style={{
                        marginTop: '16px',
                        width: '100%',
                      }}
                    >
                      <button
                        type="button"
                        onClick={handleResetAiConversation}
                        style={{
                          width: '100%',
                          background: 'linear-gradient(180deg, #1e293b 0%, #000000 100%)',
                          backgroundColor: '#000000',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '14px',
                          fontSize: '18px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          padding: '13px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow:
                            'inset 0 3px 4px rgba(255, 255, 255, 0.36), inset 0 -3.5px 5px rgba(0, 0, 0, 0.75), inset 0 0 0 1px rgba(255, 255, 255, 0.14), 0 6px 14px -3px rgba(15, 23, 42, 0.28)',
                        }}
                      >
                        Nouvelle question
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          </div>
        </div>

        {/* 2. ZONE INFÉRIEURE : GÉLULES DE SUJETS EN UNE SEULE LIGNE ("Sujets:") + BARRE DE SAISIE */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {/* Rangée unique horizontale : label "Sujets:" suivi de toutes les gélules de sujets */}
          <div
            ref={topicsScrollRef}
            className="defibeo-ai-suggestions-scroll"
            role="group"
            aria-label="Sujets Defibeo"
            onMouseDown={handleTopicsMouseDown}
            onClickCapture={handleTopicsClickCapture}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              overflowX: 'auto',
              padding: '2px clamp(18px, 2.6vw, 36px) 4px',
              scrollbarWidth: 'none',
              cursor: isTopicsDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              WebkitUserSelect: 'none',
            }}
          >
            <span
              style={{
                fontSize: '14.5px',
                fontWeight: 600,
                color: '#64748b',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                marginRight: '2px',
              }}
            >
              Sujets:
            </span>
            {AI_TOPICS.map((topic) => {
              const isSelected = Boolean(activePromptQuestion) && selectedTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  draggable={false}
                  onClick={() => handleSelectTopicTag(topic)}
                  className="defibeo-ai-suggestion-pill"
                  style={{
                    ...(isSelected
                      ? {
                          backgroundColor: '#2e54ff',
                          color: '#ffffff',
                          fontWeight: 600,
                        }
                      : undefined),
                    cursor: isTopicsDragging ? 'grabbing' : 'pointer',
                  }}
                >
                  <span>{topic.label}</span>
                </button>
              );
            })}
          </div>

          {/* Conteneur avec espace latéral pour la barre de saisie et la mention IA */}
          <div
            style={{
              width: '100%',
              padding: '0 clamp(18px, 2.6vw, 36px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {/* Barre de saisie full-width + bouton rond d'envoi affiché uniquement si >= 1 caractère */}
            <form
              onSubmit={handleQuestionFormSubmit}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                width: '100%',
              }}
            >
              {/* Conteneur pill blanc de saisie (sans icône étoile au début) */}
              <div
                style={{
                  flex: '1 1 auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: '#ffffff',
                  borderRadius: '9999px',
                  padding: '13px 18px 13px 22px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 28px -8px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03)',
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={userQuestionInput}
                  onChange={(e) => setUserQuestionInput(e.target.value)}
                  placeholder="Posez votre question sur Defibeo..."
                  aria-label="Posez votre question sur Defibeo"
                  style={{
                    flex: '1 1 auto',
                    border: 'none',
                    outline: 'none',
                    backgroundColor: 'transparent',
                    fontSize: '15.5px',
                    color: '#0f172a',
                    minWidth: 0,
                  }}
                />
              </div>

              {/* Bouton rond bleu Send : affiché uniquement lorsqu'au moins 1 caractère est saisi, avec flèche vers le haut */}
              {userQuestionInput.length > 0 && (
                <button
                  type="submit"
                  aria-label="Envoyer la question"
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: 'linear-gradient(180deg, #4da6ff 0%, #2e54ff 100%)',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                    boxShadow:
                      'inset 0 3px 4px rgba(255, 255, 255, 0.55), inset 0 -3.5px 5px rgba(7, 20, 105, 0.48), inset 0 0 0 1px rgba(120, 165, 255, 0.32), 0 10px 24px -4px rgba(29, 130, 248, 0.52), 0 0 0 3px rgba(186, 230, 253, 0.45)',
                    transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 160ms ease',
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M11 20V7.825l-5.6 5.6L4 12l8-8 8 8-1.4 1.425-5.6-5.6V20h-2Z" />
                  </svg>
                </button>
              )}
            </form>

            {/* Mention légale IA en petit sous la barre de saisie */}
            <p
              style={{
                margin: '2px 0 0 0',
                fontSize: '12px',
                lineHeight: 1.35,
                color: '#64748b',
                textAlign: 'center',
              }}
            >
              Defibeo Intelligence est une IA et peut se tromper. Veuillez nous contacter pour plus d’informations.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MODAL DE CONTACT (STYLE LOGICIEL DEFIBEO)                             */}
      {/* ===================================================================== */}
      {isContactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Nous contacter"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto',
          }}
          onClick={() => setIsContactOpen(false)}
        >
          <div
            id="defibeo-contact-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '640px',
              backgroundColor: '#ffffff',
              color: '#0f172a',
              borderRadius: '22px',
              padding: '26px 28px',
              border: '1px solid #dce1ea',
              maxHeight: '92vh',
              overflowY: 'auto',
            }}
          >
            {contactSubmittedSuccess ? (
              <div
                style={{
                  backgroundColor: '#f5f7fa',
                  borderRadius: '16px',
                  padding: '22px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a' }}>
                  Votre demande a bien été enregistrée.
                </div>
                <p style={{ fontSize: '16px', color: '#334155', margin: 0, lineHeight: 1.45 }}>
                  Un spécialiste Defibeo reviendra vers vous très rapidement pour vous accompagner. Vous pouvez également nous joindre directement sur <strong>contact@defibeo.com</strong>.
                </p>
                <div style={{ paddingTop: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setIsContactOpen(false)}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(180deg, #ff6be0 0%, #ec3ec6 100%)',
                      backgroundColor: '#fa53d5',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '14px',
                      padding: '13px 20px',
                      fontSize: '18px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow:
                        'inset 0 3px 4px rgba(255, 255, 255, 0.52), inset 0 -3.5px 5px rgba(135, 14, 108, 0.45), inset 0 0 0 1px rgba(255, 180, 240, 0.35), 0 6px 14px -3px rgba(250, 83, 213, 0.35)',
                    }}
                  >
                    Fermer
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                    >
                      Nom et prénom *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ex : Jean Dupont"
                      className="defibeo-contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                    >
                      Entreprise
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={contactCompany}
                      onChange={(e) => setContactCompany(e.target.value)}
                      placeholder="Ex : Medical360"
                      className="defibeo-contact-input"
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label
                      htmlFor="contact-email"
                      style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                    >
                      Email professionnel *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Ex : contact@entreprise.fr"
                      className="defibeo-contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                    >
                      Téléphone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Ex : 06 12 34 56 78"
                      className="defibeo-contact-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={1}
                    required
                    value={contactMessage}
                    onChange={(e) => {
                      setContactMessage(e.target.value);
                      e.currentTarget.style.height = 'auto';
                      e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
                    }}
                    placeholder="Précisez la taille de votre parc ou vos questions..."
                    className="defibeo-contact-input"
                    style={{
                      resize: 'none',
                      overflow: 'hidden',
                      minHeight: '48px',
                      height: 'auto',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isContactFormValid || isSubmittingContact}
                  style={{
                    background: 'linear-gradient(180deg, #3b63ff 0%, #2046f5 100%)',
                    backgroundColor: '#2e54ff',
                    color: '#ffffff',
                    borderRadius: '14px',
                    fontSize: '18px',
                    padding: '13px 20px',
                    border: 'none',
                    cursor: isContactFormValid && !isSubmittingContact ? 'pointer' : 'not-allowed',
                    opacity: isContactFormValid && !isSubmittingContact ? 1 : 0.5,
                    width: '100%',
                    boxShadow:
                      'inset 0 3px 4px rgba(255, 255, 255, 0.52), inset 0 -3.5px 5px rgba(7, 20, 105, 0.48), inset 0 0 0 1px rgba(120, 165, 255, 0.32), 0 6px 14px -3px rgba(46, 84, 255, 0.35)',
                  }}
                >
                  {isSubmittingContact ? 'Envoi en cours...' : 'Envoyer'}
                </button>

                {/* Autres options : Email & WhatsApp sur la même ligne 50% / 50% */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    width: '100%',
                    paddingTop: '2px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '13px',
                      color: '#64748b',
                    }}
                  >
                    Autres options:
                  </span>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px',
                      width: '100%',
                    }}
                  >
                    <a
                      href="mailto:contact@defibeo.com"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                        background: 'linear-gradient(180deg, #f8fafc 0%, #e6ecf3 100%)',
                        backgroundColor: '#f1f5f9',
                        color: '#0f172a',
                        borderRadius: '14px',
                        fontSize: '18px',
                        fontWeight: 600,
                        padding: '12px 16px',
                        textDecoration: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow:
                          'inset 0 2.5px 3.5px rgba(255, 255, 255, 0.95), inset 0 -3px 4.5px rgba(148, 163, 184, 0.38), inset 0 0 0 1px rgba(255, 255, 255, 0.75), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
                      }}
                    >
                      Email
                    </a>

                    <a
                      href="https://wa.me/447723501018"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                        background: 'linear-gradient(180deg, #f8fafc 0%, #e6ecf3 100%)',
                        backgroundColor: '#f1f5f9',
                        color: '#0f172a',
                        borderRadius: '14px',
                        fontSize: '18px',
                        fontWeight: 600,
                        padding: '12px 16px',
                        textDecoration: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow:
                          'inset 0 2.5px 3.5px rgba(255, 255, 255, 0.95), inset 0 -3px 4.5px rgba(148, 163, 184, 0.38), inset 0 0 0 1px rgba(255, 255, 255, 0.75), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
                      }}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Bouton Fermer tout en bas en full-width */}
                <button
                  type="button"
                  onClick={() => setIsContactOpen(false)}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(180deg, #ff6be0 0%, #ec3ec6 100%)',
                    backgroundColor: '#fa53d5',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '14px',
                    padding: '13px 20px',
                    fontSize: '18px',
                    cursor: 'pointer',
                    boxShadow:
                      'inset 0 3px 4px rgba(255, 255, 255, 0.52), inset 0 -3.5px 5px rgba(135, 14, 108, 0.45), inset 0 0 0 1px rgba(255, 180, 240, 0.35), 0 6px 14px -3px rgba(250, 83, 213, 0.35)',
                  }}
                >
                  Fermer
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
