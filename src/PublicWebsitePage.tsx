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

export type SupportedLanguage = 'Français' | 'English' | 'Deutsch' | 'Português' | 'Español';

interface AiTopicTag {
  id: string;
  label: string;
  defaultQuestion: string;
  suggestions: string[];
  answer: string;
}

interface UiTranslationBundle {
  htmlLang: string;
  seoTitle: string;
  seoDescription: string;
  mainAriaLabel: string;
  logoPillText: string;
  logoAriaLabel: string;
  logoAlt: string;
  langSelectAriaLabel: string;
  loginButtonText: string;
  loginButtonAriaLabel: string;
  heroPrefix: string;
  heroTypingPhrases: [string, string, string];
  heroSuffix: string;
  contactButtonText: string;
  footerCopyright: string;
  rightSectionAriaLabel: string;
  thinkingText: string;
  aiInitialTitle: string;
  aiInitialSubtitle: string;
  newQuestionButtonText: string;
  topicsLabel: string;
  topicsGroupAriaLabel: string;
  inputPlaceholder: string;
  inputAriaLabel: string;
  sendButtonAriaLabel: string;
  aiDisclaimer: string;
  contactSuccessTitle: string;
  contactSuccessMessagePrefix: string;
  closeButtonText: string;
  fieldNameLabel: string;
  fieldNamePlaceholder: string;
  fieldCompanyLabel: string;
  fieldCompanyPlaceholder: string;
  fieldEmailLabel: string;
  fieldEmailPlaceholder: string;
  fieldPhoneLabel: string;
  fieldPhonePlaceholder: string;
  fieldMessageLabel: string;
  fieldMessagePlaceholder: string;
  submitButtonText: string;
  submittingButtonText: string;
  otherOptionsLabel: string;
  fallbackAiAnswer: string;
  topics: AiTopicTag[];
}

const TRANSLATIONS: Record<SupportedLanguage, UiTranslationBundle> = {
  Français: {
    htmlLang: 'fr',
    seoTitle: 'Defibeo — Logiciel GMAO, FSM & Infogérance de Défibrillateurs',
    seoDescription:
      'Découvrez Defibeo, le logiciel tout-en-un pour l’infogérance de défibrillateurs, la planification de tournées FSM, la GMAO et l’application mobile technicien. Consultez nos fonctionnalités et tarifs.',
    mainAriaLabel: 'Présentation officielle et tarifs du logiciel Defibeo',
    logoPillText: 'Logiciel Defibeo',
    logoAriaLabel: 'Logiciel Defibeo — Accueil',
    logoAlt: 'Icône Defibeo',
    langSelectAriaLabel: 'Choisir la langue',
    loginButtonText: 'Connexion',
    loginButtonAriaLabel: 'Connexion au logiciel Defibeo',
    heroPrefix: 'Logiciel métier leader pour',
    heroTypingPhrases: ['les interventions', 'l’infogérance', 'la traçabilité'],
    heroSuffix: 'des défibrillateurs',
    contactButtonText: 'Nous contacter',
    footerCopyright: '© 2026 Defibeo. Une solution éditée par Deroesch. Tous droits réservés.',
    rightSectionAriaLabel: 'Assistant IA interactif Defibeo — Questions et fonctionnalités',
    thinkingText: 'Réflexion…',
    aiInitialTitle: 'Une question, une réponse',
    aiInitialSubtitle:
      'Sélectionnez un sujet ou posez directement votre question sur les fonctionnalités et capacités du logiciel Defibeo.',
    newQuestionButtonText: 'Nouvelle question',
    topicsLabel: 'Sujets:',
    topicsGroupAriaLabel: 'Sujets Defibeo',
    inputPlaceholder: 'Posez votre question sur Defibeo...',
    inputAriaLabel: 'Posez votre question sur Defibeo',
    sendButtonAriaLabel: 'Envoyer la question',
    aiDisclaimer:
      'Defibeo Intelligence est une IA et peut se tromper. Veuillez nous contacter pour plus d’informations.',
    contactSuccessTitle: 'Votre demande a bien été enregistrée.',
    contactSuccessMessagePrefix:
      'Un spécialiste Defibeo reviendra vers vous très rapidement pour vous accompagner. Vous pouvez également nous joindre directement sur ',
    closeButtonText: 'Fermer',
    fieldNameLabel: 'Nom et prénom *',
    fieldNamePlaceholder: 'Ex : Jean Dupont',
    fieldCompanyLabel: 'Entreprise',
    fieldCompanyPlaceholder: 'Ex : Medical360',
    fieldEmailLabel: 'Email professionnel *',
    fieldEmailPlaceholder: 'Ex : contact@entreprise.fr',
    fieldPhoneLabel: 'Téléphone',
    fieldPhonePlaceholder: 'Ex : 06 12 34 56 78',
    fieldMessageLabel: 'Message *',
    fieldMessagePlaceholder: 'Précisez la taille de votre parc ou vos questions...',
    submitButtonText: 'Envoyer',
    submittingButtonText: 'Envoi en cours...',
    otherOptionsLabel: 'Autres options:',
    fallbackAiAnswer:
      'Defibeo réunit sur une interface unique l’ensemble de vos modules métiers : Rapports & GMAO, Interventions & FSM, Traçabilité & Géo’DAE, Support Clients, CRM, Satisfaction, Stocks, Temps, Variables, Messagerie interne, Situation Temps Réel, Webapp Technicien, Portail Clients, Ressources & GED ainsi que les extensions Eduxeo et Extincteo.',
    topics: [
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
          'Defibeo est proposé en 3 formules TTC incluant toutes les fonctionnalités de la plateforme et la Webapp Technicien :\n• Tarif 1 (jusqu’à 500 défibrillateurs · 1 utilisateur) : Licence 1 500€ TTC puis 150€ TTC/mois (ou 1 500€ TTC/an).\n• Tarif 2 (jusqu’à 4 000 défibrillateurs · 6 admins + 6 techniciens) : Licence 3 000€ TTC puis 300€ TTC/mois (ou 3 000€ TTC/an).\n• Tarif 3 (défibrillateurs et utilisateurs illimités) : Licence 6 000€ TTC puis 600€ TTC/mois (ou 6 700€ TTC/an).\n\nOptions à coût unique (sans surcoût mensuel) : Extension Eduxeo (+700€ TTC) et Extension Extincteo (+1 000€ TTC).',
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
          'Defibeo assure une traçabilité unitaire exhaustive de chaque défibrillateur et équipement : numéros de série, localisation précise, modèles de coffrets, numéros de lots et dates de péremption des batteries et électrodes (adultes et pédiatriques).\n\nLa plateforme calcule en continu le taux de conformité du parc, déclenche des alertes préventives automatiques, orchestre les campagnes mensuelles d’Auto-Vigilance par email et produit les exports normalisés pour la base nationale Géo’DAE / Atlasanté.',
      },
      {
        id: 'support-clients',
        label: 'Support Clients',
        defaultQuestion: 'Comment fonctionne le module Support Clients et la gestion des tickets SAV ?',
        suggestions: [
          'Ouverture de ticket par QR code ?',
          'Déclaration de défibrillateur utilisé ?',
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
          'Catalogue des modèles de défibrillateurs ?',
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
          'Partage de fiches défibrillateurs et rapports ?',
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
          'Le module Ressources & GED centralise toute votre bibliothèque documentaire et réglementaire : manuels constructeurs par modèle de défibrillateur, fiches de procédures techniques, certificats de conformité, documents contractuels et supports vidéo.\n\nChaque document est classé, recherchable instantanément et accessible aussi bien par les gestionnaires au bureau que par les techniciens en intervention depuis leur Webapp mobile.',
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
          'L’extension Eduxeo intègre directement dans Defibeo un module complet de gestion des formations (initiation à l’utilisation du défibrillateur, gestes de premiers secours, sensibilisation) : planification des sessions, gestion du fichier des stagiaires, signature tactile des feuilles d’émargement numériques et génération automatique des attestations et certificats de formation.\n\nEduxeo est activable sur tous les forfaits pour un paiement unique de 700€ TTC lors de l’acquisition de la licence (sans aucun surcoût mensuel).',
      },
      {
        id: 'extension-extincteo',
        label: 'Extension Extincteo',
        defaultQuestion: 'Que comprend l’extension Extincteo pour la maintenance des extincteurs ?',
        suggestions: [
          'Gestion du parc d’extincteurs ?',
          'Tournées FSM et rapports GMAO incendie ?',
          'Mutualisation avec le parc de défibrillateurs ?',
          'Quel est le tarif de l’extension Extincteo ?',
        ],
        answer:
          'L’extension Extincteo étend la puissance du FSM et de la GMAO Defibeo à la gestion et la vérification périodique des parcs d’extincteurs et matériels de sécurité incendie. Vos techniciens gèrent sur une seule et même interface leurs tournées défibrillateurs et extincteurs, saisissent leurs rapports de vérification réglementaire et partagent un Portail Client unifié.\n\nExtincteo est disponible en option sur tous les forfaits pour un coût unique de 1 000€ TTC (sans abonnement mensuel supplémentaire).',
      },
    ],
  },

  English: {
    htmlLang: 'en',
    seoTitle: 'Defibeo — CMMS, FSM & Managed Services Software for Defibrillators',
    seoDescription:
      'Discover Defibeo, the all-in-one software for defibrillator fleet management, FSM route planning, CMMS maintenance reports, and the mobile technician webapp.',
    mainAriaLabel: 'Official presentation and pricing of the Defibeo software',
    logoPillText: 'Defibeo Software',
    logoAriaLabel: 'Defibeo Software — Home',
    logoAlt: 'Defibeo Icon',
    langSelectAriaLabel: 'Choose language',
    loginButtonText: 'Sign in',
    loginButtonAriaLabel: 'Sign in to Defibeo software',
    heroPrefix: 'Leading business software for',
    heroTypingPhrases: ['field operations', 'managed services', 'full traceability'],
    heroSuffix: 'of defibrillators',
    contactButtonText: 'Contact us',
    footerCopyright: '© 2026 Defibeo. A software solution published by Deroesch. All rights reserved.',
    rightSectionAriaLabel: 'Defibeo interactive AI assistant — Questions and features',
    thinkingText: 'Thinking…',
    aiInitialTitle: 'One question, one answer',
    aiInitialSubtitle:
      'Select a topic or directly ask your question about the features and capabilities of the Defibeo software.',
    newQuestionButtonText: 'New question',
    topicsLabel: 'Topics:',
    topicsGroupAriaLabel: 'Defibeo Topics',
    inputPlaceholder: 'Ask your question about Defibeo...',
    inputAriaLabel: 'Ask your question about Defibeo',
    sendButtonAriaLabel: 'Send question',
    aiDisclaimer:
      'Defibeo Intelligence is an AI and can make mistakes. Please contact us for more information.',
    contactSuccessTitle: 'Your request has been received.',
    contactSuccessMessagePrefix:
      'A Defibeo specialist will get back to you very shortly to assist you. You can also reach us directly at ',
    closeButtonText: 'Close',
    fieldNameLabel: 'Full name *',
    fieldNamePlaceholder: 'E.g. John Smith',
    fieldCompanyLabel: 'Company',
    fieldCompanyPlaceholder: 'E.g. Medical360',
    fieldEmailLabel: 'Business email *',
    fieldEmailPlaceholder: 'E.g. contact@company.com',
    fieldPhoneLabel: 'Phone',
    fieldPhonePlaceholder: 'E.g. +44 7700 900000',
    fieldMessageLabel: 'Message *',
    fieldMessagePlaceholder: 'Specify the size of your defibrillator fleet or your questions...',
    submitButtonText: 'Send',
    submittingButtonText: 'Sending...',
    otherOptionsLabel: 'Other options:',
    fallbackAiAnswer:
      'Defibeo brings all your business modules together in a single interface: Reports & CMMS, Field Operations & FSM, Traceability & Regulatory Compliance, Customer Support, CRM, Satisfaction, Inventory, Time Tracking, Variables, Internal Messaging, Real-Time Operations, Technician Webapp, Client Portal, Resources & DMS, as well as the Eduxeo and Extincteo extensions.',
    topics: [
      {
        id: 'offres-tarifs',
        label: 'Plans & Pricing',
        defaultQuestion: 'What are the plans and prices (incl. tax) for the Defibeo software?',
        suggestions: [
          'Details of the 3 plans?',
          'Pricing for Eduxeo & Extincteo extensions?',
          'Discount on annual subscription?',
          'Is the Technician Webapp included?',
        ],
        answer:
          'Defibeo is available in 3 all-inclusive plans (incl. tax) featuring all platform modules and the Technician Webapp:\n• Tier 1 (up to 500 defibrillators · 1 user): €1,500 license then €150/month (or €1,500/year).\n• Tier 2 (up to 4,000 defibrillators · 6 admins + 6 technicians): €3,000 license then €300/month (or €3,000/year).\n• Tier 3 (unlimited defibrillators and users): €6,000 license then €600/month (or €6,700/year).\n\nOne-time optional add-ons (no recurring monthly fee): Eduxeo Extension (+€700) and Extincteo Extension (+€1,000).',
      },
      {
        id: 'inscription-deploiement',
        label: 'Onboarding & Deployment',
        defaultQuestion: 'How do onboarding, data migration, and deployment work with Defibeo?',
        suggestions: [
          'Import my existing Excel fleet?',
          'Setup turnaround time?',
          'Team training and onboarding?',
          'Custom branding with my company colors?',
        ],
        answer:
          'Onboarding and deploying your Defibeo environment is fast and turnkey:\n• Dedicated environment setup: creation and customization of your platform as soon as your plan is confirmed.\n• Fleet data migration & import: assisted import of your defibrillators, clients, maintenance contracts, and expiry dates (batteries, pads) from Excel files or your legacy tool.\n• Launch & guidance: setup of administrator accounts, Technician Webapp access, and Client Portal credentials for immediate live operation.',
      },
      {
        id: 'rapports-gmao',
        label: 'Reports & CMMS',
        defaultQuestion: 'How do maintenance reports and CMMS work in Defibeo?',
        suggestions: [
          'PDF generation with ECG trace?',
          'Loaner equipment tracking?',
          'On-site signature or PIN validation?',
          'Office review before sending to the client?',
        ],
        answer:
          'The Defibeo Reports & CMMS module automatically generates standardized, timestamped PDF maintenance reports: visual and functional checks, shock test and ECG waveform trace, installation photos, full loaner unit tracking (with active alerts while a loan is open), and on-site sign-off via touch signature or client PIN code.\n\nEvery report can be reviewed or adjusted by the back office before final approval, automatically updates the defibrillator expiry dates, and is instantly delivered to the client.',
      },
      {
        id: 'interventions-fsm',
        label: 'Operations & FSM',
        defaultQuestion: 'How does Defibeo handle field service scheduling and FSM routes?',
        suggestions: [
          'Filtering by region and postal code?',
          'Client visit notification campaigns?',
          'Route optimization?',
          'Bulk assignment to technicians?',
        ],
        answer:
          'The FSM (Field Service Management) engine centralizes preventive and corrective maintenance scheduling. Filter your fleet by region, postal code, client, or upcoming expiry window (30/90 days), then build and assign optimized routes to your technicians in just a few clicks.\n\nDefibeo also includes automated client visit notification campaigns with response tracking, map-based route visualization, and real-time synchronization with the Technician Webapp.',
      },
      {
        id: 'tracabilite',
        label: 'Traceability',
        defaultQuestion: 'How is regulatory traceability ensured across the defibrillator fleet?',
        suggestions: [
          'Battery and electrode lot tracking?',
          'Compliance rate calculation?',
          'Self-Monitoring email campaigns?',
          'Géo’DAE & national registry exports?',
        ],
        answer:
          'Defibeo guarantees end-to-end unit traceability for every defibrillator and accessory: serial numbers, exact geolocation, cabinet models, batch numbers, and expiry dates for batteries and electrode pads (adult and pediatric).\n\nThe platform continuously calculates fleet compliance rates, triggers automated preventive alerts, runs monthly Self-Monitoring email campaigns, and exports standardized files for national registries such as Géo’DAE / Atlasanté.',
      },
      {
        id: 'support-clients',
        label: 'Customer Support',
        defaultQuestion: 'How does the Customer Support and service ticketing module work?',
        suggestions: [
          'Ticket creation via QR code?',
          'Reporting an emergency defibrillator use?',
          'One-click conversion into an FSM job?',
          'Tracking New / In Progress / Resolved statuses?',
        ],
        answer:
          'The Customer Support module centralizes all service requests and incident reports: defibrillator used in an emergency, status indicator fault, damaged cabinet, or consumable reorder. Tickets can be submitted by clients from their Client Portal or by scanning the QR code on the device.\n\nYour team tracks progress (New, In Progress, Resolved), dispatches an FSM field job or CRM case in one click, and automatically notifies the client at every stage.',
      },
      {
        id: 'crm',
        label: 'CRM',
        defaultQuestion: 'What features are included in Defibeo’s built-in CRM module?',
        suggestions: [
          'Quotes and purchase orders?',
          'Maintenance contract tracking?',
          'Automated sales follow-up emails?',
          'Pennylane accounting sync?',
        ],
        answer:
          'Defibeo’s industry CRM brings together prospect tracking, multi-site accounts, managed service contracts, and sales opportunities. Create and convert quotes and purchase orders directly in the interface, log interaction history, and schedule email follow-ups.\n\nThe module is natively linked to each client’s technical fleet and includes billing synchronization (including Pennylane integration).',
      },
      {
        id: 'satisfaction',
        label: 'Satisfaction',
        defaultQuestion: 'How does Defibeo measure customer satisfaction after field visits?',
        suggestions: [
          'Automated survey delivery?',
          'Star ratings and client reviews?',
          'Linked directly to the CMMS report?',
          'Quality tracking per technician?',
        ],
        answer:
          'The Satisfaction module lets you continuously measure the perceived quality of your field operations. After a maintenance visit, the client accesses a clean feedback page to download their PDF report, leave a star rating, and write a review.\n\nEach review is automatically linked to the job reference and assigned technician, calculating average satisfaction scores with instant drill-down into mission details.',
      },
      {
        id: 'stocks',
        label: 'Inventory',
        defaultQuestion: 'How do inventory management, van stock, and shipments work?',
        suggestions: [
          'Central warehouse and technician van stock?',
          'Traceability of distributed consumables?',
          'Supplier purchase orders and shipments?',
          'Technician stock audits?',
        ],
        answer:
          'Defibeo manages your entire supply chain across three complementary views: Central Warehouse Stock, Technician Van Stock assigned to each field engineer, and the history of Distributed Stock installed during interventions.\n\nTrack quantities, low-stock thresholds, lot numbers, and expiry dates, manage supplier orders and outbound shipments (with packing lists), and perform stock audits from the Webapp or back office.',
      },
      {
        id: 'temps',
        label: 'Time Tracking',
        defaultQuestion: 'How do working time tracking and clock-ins work in Defibeo?',
        suggestions: [
          'Clock-in from the mobile Webapp?',
          'Break and daily shift tracking?',
          'Timesheets per employee?',
          'Payroll hours export?',
        ],
        answer:
          'The Time Tracking module provides accurate time logging for technicians and staff. From their mobile Webapp or workstation, team members record shift start, breaks, and shift end in a single tap.\n\nManagers get a consolidated dashboard automatically calculating hours worked, daily shift spans, and weekly or monthly totals, with direct timesheet export for HR and payroll.',
      },
      {
        id: 'variables',
        label: 'Variables',
        defaultQuestion: 'What is the Variables module used for in Defibeo configuration?',
        suggestions: [
          'Catalog of defibrillator models?',
          'Battery and electrode models?',
          'Cabinet models and lifespans?',
          'Standardizing field data entry?',
        ],
        answer:
          'The Variables module is the central technical repository of your Defibeo environment. Configure your official catalogs of defibrillator models, cabinet models, electrode models, and battery models along with their brands and specifications.\n\nThis master catalog automatically populates all back-office and Technician Webapp forms to ensure fast, standardized, error-free data entry across your entire fleet.',
      },
      {
        id: 'messagerie',
        label: 'Messaging',
        defaultQuestion: 'How does internal Messaging work between the office and field technicians?',
        suggestions: [
          'Smart “/” slash command?',
          'Sharing defibrillator cards and reports?',
          'Sending photos and documents?',
          'Real-time synchronization?',
        ],
        answer:
          'Built-in Messaging connects your back-office staff and field technicians in real time without relying on insecure third-party chat apps. It supports photo sharing, document attachments, and live presence indicators.\n\nIts standout feature is the smart “/” command: typing “/” in the message box lets you mention and insert an interactive Defibrillator card, Client, CMMS Report, or FSM Mission in one click.',
      },
      {
        id: 'situation-temps-reel',
        label: 'Real-Time Operations',
        defaultQuestion: 'What does the Real-Time Operations view and TV screen mode offer?',
        suggestions: [
          'Live map of field operations?',
          'Route completion progress?',
          'Fullscreen / TV Wall projection mode?',
          'Priority support alert visualization?',
        ],
        answer:
          'The Real-Time Operations module acts as a live operational control tower. It displays on an interactive map the live location and progress of the day’s interventions, key performance metrics (completed, in-progress, and remaining stops), and priority alerts.\n\nIt includes a high-contrast TV Projection mode designed for continuous display on wall screens in your supervision room.',
      },
      {
        id: 'webapp-technicien',
        label: 'Technician Webapp',
        defaultQuestion: 'What features are included in the smartphone Technician Webapp?',
        suggestions: [
          'Daily route sheet and GPS navigation?',
          'Camera barcode and lot scanning?',
          'Expense receipt capture?',
          'Is the Webapp included in all plans?',
        ],
        answer:
          'Natively included in all Defibeo plans, the Technician Webapp provides a fast mobile interface built for the field: FSM mission schedule, one-tap GPS navigation, guided CMMS report entry with camera optical scanning for serial numbers and barcodes (DataMatrix/EAN), and van stock management.\n\nIt also includes time clock-in, expense reporting (receipt photo capture), and team messaging.',
      },
      {
        id: 'portail-clients',
        label: 'Client Portal',
        defaultQuestion: 'What can your end customers do from their Client Portal?',
        suggestions: [
          'Multi-site fleet supervision?',
          'Downloading PDF maintenance reports?',
          'Submitting Self-Monitoring checks?',
          'Opening support tickets?',
        ],
        answer:
          'The Client Portal gives your end customers (municipalities, businesses, multi-site accounts) a secure 24/7 extranet. They can view the map and compliance status of all their defibrillators, download PDF intervention reports, and access their digital maintenance logbook.\n\nThey can also validate periodic Self-Monitoring checks and report an incident or service request in seconds.',
      },
      {
        id: 'ressources-ged',
        label: 'Resources & DMS',
        defaultQuestion: 'How does the Resources & DMS (Document Management System) module work?',
        suggestions: [
          'Centralized technical manuals?',
          'Accessible from the Technician Webapp?',
          'Archiving certificates and contracts?',
          'Training videos and guides?',
        ],
        answer:
          'The Resources & DMS module centralizes your entire technical and regulatory document library: manufacturer manuals by defibrillator model, technical procedure sheets, compliance certificates, contracts, and video guides.\n\nEvery document is organized, instantly searchable, and accessible both to office managers and to field technicians via their mobile Webapp.',
      },
      {
        id: 'extension-eduxeo',
        label: 'Eduxeo Extension',
        defaultQuestion: 'What is included in the Eduxeo extension for training and attendance sheets?',
        suggestions: [
          'Session and trainee management?',
          'Digital attendance sign-in sheets?',
          'Automated certificate generation?',
          'What is the price of the Eduxeo extension?',
        ],
        answer:
          'The Eduxeo extension embeds a complete training management module directly inside Defibeo (defibrillator awareness, first-aid training, instruction sessions): session scheduling, trainee roster management, digital touch-signature attendance sheets, and automatic generation of training certificates.\n\nEduxeo can be activated on any plan for a one-time payment of €700 incl. tax when purchasing the license (with no extra monthly fee).',
      },
      {
        id: 'extension-extincteo',
        label: 'Extincteo Extension',
        defaultQuestion: 'What is included in the Extincteo extension for fire extinguisher maintenance?',
        suggestions: [
          'Fire extinguisher fleet management?',
          'Combined FSM routes and fire CMMS reports?',
          'Unified with the defibrillator fleet?',
          'What is the price of the Extincteo extension?',
        ],
        answer:
          'The Extincteo extension expands Defibeo’s FSM and CMMS power to the management and periodic inspection of fire extinguishers and fire safety equipment. Your technicians manage both defibrillator and extinguisher visits in a single interface, complete regulatory inspection reports, and share a unified Client Portal.\n\nExtincteo is available on all plans for a one-time fee of €1,000 incl. tax (with no additional monthly subscription).',
      },
    ],
  },

  Deutsch: {
    htmlLang: 'de',
    seoTitle: 'Defibeo — Instandhaltungs-, FSM- & Verwaltungssoftware für Defibrillatoren',
    seoDescription:
      'Entdecken Sie Defibeo, die All-in-One-Software für das Management von Defibrillatoren, FSM-Tourenplanung, GMAO-Wartungsberichte und die mobile Techniker-Webapp.',
    mainAriaLabel: 'Offizielle Vorstellung und Preise der Defibeo-Software',
    logoPillText: 'Defibeo-Software',
    logoAriaLabel: 'Defibeo-Software — Startseite',
    logoAlt: 'Defibeo-Symbol',
    langSelectAriaLabel: 'Sprache wählen',
    loginButtonText: 'Anmelden',
    loginButtonAriaLabel: 'Anmeldung bei der Defibeo-Software',
    heroPrefix: 'Führende Branchensoftware für',
    heroTypingPhrases: ['Wartungseinsätze', 'das Parkmanagement', 'die Rückverfolgbarkeit'],
    heroSuffix: 'von Defibrillatoren',
    contactButtonText: 'Kontaktieren Sie uns',
    footerCopyright: '© 2026 Defibeo. Eine Softwarelösung von Deroesch. Alle Rechte vorbehalten.',
    rightSectionAriaLabel: 'Interaktiver KI-Assistent von Defibeo — Fragen und Funktionen',
    thinkingText: 'Nachdenken…',
    aiInitialTitle: 'Eine Frage, eine Antwort',
    aiInitialSubtitle:
      'Wählen Sie ein Thema oder stellen Sie direkt Ihre Frage zu den Funktionen und Möglichkeiten der Defibeo-Software.',
    newQuestionButtonText: 'Neue Frage',
    topicsLabel: 'Themen:',
    topicsGroupAriaLabel: 'Defibeo-Themen',
    inputPlaceholder: 'Stellen Sie Ihre Frage zu Defibeo...',
    inputAriaLabel: 'Stellen Sie Ihre Frage zu Defibeo',
    sendButtonAriaLabel: 'Frage senden',
    aiDisclaimer:
      'Defibeo Intelligence ist eine KI und kann Fehler machen. Bitte kontaktieren Sie uns für weitere Informationen.',
    contactSuccessTitle: 'Ihre Anfrage wurde erfolgreich registriert.',
    contactSuccessMessagePrefix:
      'Ein Defibeo-Spezialist wird sich in Kürze bei Ihnen melden, um Sie zu begleiten. Sie erreichen uns auch direkt unter ',
    closeButtonText: 'Schließen',
    fieldNameLabel: 'Vor- und Nachname *',
    fieldNamePlaceholder: 'Z. B. Max Mustermann',
    fieldCompanyLabel: 'Unternehmen',
    fieldCompanyPlaceholder: 'Z. B. Medical360',
    fieldEmailLabel: 'Geschäftliche E-Mail *',
    fieldEmailPlaceholder: 'Z. B. kontakt@unternehmen.de',
    fieldPhoneLabel: 'Telefon',
    fieldPhonePlaceholder: 'Z. B. +49 170 1234567',
    fieldMessageLabel: 'Nachricht *',
    fieldMessagePlaceholder: 'Geben Sie die Größe Ihres Bestands oder Ihre Fragen an...',
    submitButtonText: 'Senden',
    submittingButtonText: 'Wird gesendet...',
    otherOptionsLabel: 'Weitere Optionen:',
    fallbackAiAnswer:
      'Defibeo vereint alle Fachmodule auf einer einzigen Oberfläche: Berichte & Instandhaltung (GMAO), Einsätze & FSM, Rückverfolgbarkeit & Konformität, Kundensupport, CRM, Kundenzufriedenheit, Lager & Bestände, Zeiterfassung, Variablen, Interner Chat, Echtzeit-Lagebild, Techniker-Webapp, Kundenportal, Ressourcen & DMS sowie die Erweiterungen Eduxeo und Extincteo.',
    topics: [
      {
        id: 'offres-tarifs',
        label: 'Angebote & Preise',
        defaultQuestion: 'Welche Pakete und Bruttopreise gibt es für die Defibeo-Software?',
        suggestions: [
          'Details zu den 3 Paketen?',
          'Preise der Erweiterungen Eduxeo & Extincteo?',
          'Vorteil beim Jahresabonnement?',
          'Ist die Techniker-Webapp enthalten?',
        ],
        answer:
          'Defibeo wird in 3 Komplettpaketen (inkl. MwSt.) angeboten, die sämtliche Funktionen der Plattform sowie die Techniker-Webapp beinhalten:\n• Tarif 1 (bis zu 500 Defibrillatoren · 1 Nutzer): Lizenz 1.500 € inkl. MwSt., danach 150 € inkl. MwSt./Monat (oder 1.500 €/Jahr).\n• Tarif 2 (bis zu 4.000 Defibrillatoren · 6 Admins + 6 Techniker): Lizenz 3.000 € inkl. MwSt., danach 300 € inkl. MwSt./Monat (oder 3.000 €/Jahr).\n• Tarif 3 (unbegrenzte Defibrillatoren und Nutzer): Lizenz 6.000 € inkl. MwSt., danach 600 € inkl. MwSt./Monat (oder 6.700 €/Jahr).\n\nOptionen zum Einmalpreis (ohne monatliche Zusatzkosten): Erweiterung Eduxeo (+700 € inkl. MwSt.) und Erweiterung Extincteo (+1.000 € inkl. MwSt.).',
      },
      {
        id: 'inscription-deploiement',
        label: 'Registrierung & Einführung',
        defaultQuestion: 'Wie laufen Registrierung, Datenübernahme und Einführung von Defibeo ab?',
        suggestions: [
          'Import meiner bestehenden Excel-Bestandsliste?',
          'Dauer bis zur Inbetriebnahme?',
          'Begleitung und Schulung der Teams?',
          'Anpassung an mein Unternehmensdesign?',
        ],
        answer:
          'Die Registrierung und Bereitstellung Ihrer Defibeo-Umgebung erfolgen schnell und schlüsselfertig:\n• Einrichtung Ihrer dedizierten Umgebung: Erstellung und Personalisierung Ihrer Plattform direkt nach Freigabe Ihres Tarifs.\n• Datenübernahme & Bestandsimport: Unterstützter Import Ihrer Defibrillatoren, Kunden, Verträge und Ablaufdaten (Batterien, Elektroden) aus Excel-Dateien oder Ihrem bisherigen System.\n• Go-Live & Begleitung: Konfiguration der Administratorenkonten, der Techniker-Webapp und der Kundenportal-Zugänge für den sofortigen produktiven Einsatz.',
      },
      {
        id: 'rapports-gmao',
        label: 'Berichte & Instandhaltung',
        defaultQuestion: 'Wie funktionieren Einsatzberichte und Instandhaltung (GMAO) in Defibeo?',
        suggestions: [
          'PDF-Erstellung mit EKG-Kurve?',
          'Verwaltung von Leihgeräten?',
          'Freigabe per Unterschrift oder PIN-Code?',
          'Prüfung im Büro vor dem Kundenversand?',
        ],
        answer:
          'Das Modul Berichte & Instandhaltung erstellt automatisch normgerechte, zeitgestempelte PDF-Wartungsberichte: Sicht- und Funktionsprüfungen, Schocktest und EKG-Kurve, Installationsfotos, vollständige Verwaltung von Leihgeräten (mit aktivem Hinweis während der Leihdauer) sowie Vor-Ort-Bestätigung per Touch-Unterschrift oder Kunden-PIN.\n\nJeder Bericht kann vor der endgültigen Freigabe im Büro geprüft oder korrigiert werden, aktualisiert automatisch die Ablaufdaten des Defibrillators und wird sofort an den Kunden übermittelt.',
      },
      {
        id: 'interventions-fsm',
        label: 'Einsätze & FSM',
        defaultQuestion: 'Wie steuert Defibeo die Einsatzplanung und FSM-Wartungstouren?',
        suggestions: [
          'Filterung nach Gebiet und Postleitzahl?',
          'Terminankündigungen an Kunden?',
          'Routenoptimierung?',
          'Massenzuweisung an Techniker?',
        ],
        answer:
          'Die FSM-Engine (Field Service Management) zentralisiert die Planung Ihrer präventiven und kurativen Wartungen. Filtern Sie Ihren Bestand nach Region, Postleitzahl, Kunde oder Ablauffrist (30/90 Tage) und erstellen bzw.weisen Sie Ihren Technikern mit wenigen Klicks optimierte Touren zu.\n\nDefibeo umfasst zudem Ankündigungskampagnen inklusive Rückmeldungsverfolgung, Kartenansicht der Fahrtrouten und Echtzeit-Synchronisation mit der Techniker-Webapp.',
      },
      {
        id: 'tracabilite',
        label: 'Rückverfolgbarkeit',
        defaultQuestion: 'Wie wird die gesetzliche Rückverfolgbarkeit des Defibrillator-Bestands sichergestellt?',
        suggestions: [
          'Chargenverfolgung für Batterien und Elektroden?',
          'Berechnung der Konformitätsquote?',
          'Automatische Eigenkontroll-Kampagnen?',
          'Standardisierte Register-Exporte?',
        ],
        answer:
          'Defibeo gewährleistet eine lückenlose Einzelverfolgung jedes Defibrillators und Zubehörs: Seriennummern, exakter Standort, Wandkasten-Modelle, Chargennummern sowie Ablaufdaten von Batterien und Elektroden (Erwachsene und Kinder).\n\nDie Plattform berechnet laufend die Konformitätsquote des Bestands, löst automatische Vorwarnungen aus, steuert monatliche Eigenkontroll-Kampagnen per E-Mail und erstellt normierte Register-Exporte.',
      },
      {
        id: 'support-clients',
        label: 'Kundensupport',
        defaultQuestion: 'Wie funktionieren das Modul Kundensupport und das Service-Ticketsystem?',
        suggestions: [
          'Ticketeröffnung per QR-Code?',
          'Meldung eines eingesetzten Defibrillators?',
          'Umwandlung in einen FSM-Einsatz?',
          'Statusverfolgung Neu / In Bearbeitung / Gelöst?',
        ],
        answer:
          'Das Modul Kundensupport bündelt alle Serviceanfragen und Störungsmeldungen: im Notfall eingesetzter Defibrillator, blinkende Statusanzeige, beschädigter Wandkasten oder Nachbestellung von Verbrauchsmaterial. Tickets können vom Kunden im Kundenportal oder durch Scannen des QR-Codes am Gerät erstellt werden.\n\nIhre Teams verfolgen den Bearbeitungsstand (Neu, In Bearbeitung, Gelöst), lösen mit einem Klick einen FSM-Einsatz oder CRM-Vorgang aus und informieren den Kunden automatisch bei jedem Schritt.',
      },
      {
        id: 'crm',
        label: 'CRM',
        defaultQuestion: 'Welche Funktionen bietet das in Defibeo integrierte CRM-Modul?',
        suggestions: [
          'Verwaltung von Angeboten und Aufträgen?',
          'Überwachung von Wartungsverträgen?',
          'Vertriebs-Follow-ups per E-Mail?',
          'Buchhaltungs-Synchronisation mit Pennylane?',
        ],
        answer:
          'Das Branchen-CRM von Defibeo vereint die Betreuung Ihrer Interessenten, Multi-Site-Kunden, Wartungsverträge und Verkaufschancen. Erstellen und wandeln Sie Angebote sowie Auftragsbestätigungen direkt in der Oberfläche um, dokumentieren Sie die Kommunikationshistorie und planen Sie E-Mail-Nachfassaktionen.\n\nDas Modul ist direkt mit dem technischen Gerätebestand des Kunden verknüpft und bietet eine Schnittstelle zur Rechnungsstellung (u. a. über Pennylane).',
      },
      {
        id: 'satisfaction',
        label: 'Zufriedenheit',
        defaultQuestion: 'Wie misst Defibeo die Kundenzufriedenheit nach Wartungseinsätzen?',
        suggestions: [
          'Automatischer Fragebogenversand?',
          'Sternebewertung und Kundenkommentare?',
          'Verknüpfung mit dem Wartungsbericht?',
          'Qualitätsauswertung pro Techniker?',
        ],
        answer:
          'Mit dem Modul Zufriedenheit messen Sie kontinuierlich die wahrgenommene Qualität Ihrer Außendiensteinsätze. Nach einer Wartung erhält der Kunde Zugriff auf ein übersichtliches Bewertungsformular, über das er seinen PDF-Bericht herunterladen, eine Sternebewertung abgeben und einen Kommentar hinterlassen kann.\n\nJede Bewertung wird automatisch mit der Einsatzreferenz und dem zuständigen Techniker verknüpft – inklusive Durchschnittsnote und Direktzugriff auf die Einsatzdetails.',
      },
      {
        id: 'stocks',
        label: 'Lager & Bestände',
        defaultQuestion: 'Wie funktionieren Lagerverwaltung, Fahrzeugbestände und Versand?',
        suggestions: [
          'Zentrallager und Fahrzeugbestände?',
          'Rückverfolgbarkeit verbauter Artikel?',
          'Lieferantenbestellungen und Versand?',
          'Techniker-Inventuren?',
        ],
        answer:
          'Defibeo steuert Ihre gesamte Logistikkette über drei Ansichten: das Zentrallager, die jedem Techniker zugewiesenen Fahrzeugbestände sowie die Historie der bei Einsätzen verbauten Artikel.\n\nSie überwachen Mengen, Meldebestände, Chargennummern und Ablaufdaten, verwalten Lieferantenbestellungen sowie Sendungen (inkl. Packlisten) und führen Inventuren direkt über die Webapp oder das Backoffice durch.',
      },
      {
        id: 'temps',
        label: 'Zeiterfassung',
        defaultQuestion: 'Wie funktioniert die Arbeitszeiterfassung in Defibeo?',
        suggestions: [
          'Stempeln über die mobile Webapp?',
          'Erfassung von Pausen und Tagesarbeitszeit?',
          'Stundenzettel pro Mitarbeiter?',
          'Export für die Lohnabrechnung?',
        ],
        answer:
          'Das Modul Zeiterfassung gewährleistet eine präzise Stundenerfassung Ihrer Techniker und Mitarbeiter. Über die mobile Webapp oder am Arbeitsplatz erfassen die Teams Arbeitsbeginn, Pausen und Feierabend mit einem Klick.\n\nVerantwortliche verfügen über ein konsolidiertes Dashboard mit automatischer Berechnung der Arbeitszeiten, Tagesamplituden sowie Wochen- und Monatssummen inklusive Direktexport für die Lohnabrechnung.',
      },
      {
        id: 'variables',
        label: 'Variablen',
        defaultQuestion: 'Wozu dient das Modul Variablen in der Konfiguration von Defibeo?',
        suggestions: [
          'Katalog der Defibrillator-Modelle?',
          'Batterie- und Elektrodenmodelle?',
          'Wandkasten-Modelle und Laufzeiten?',
          'Standardisierung der Datenerfassung?',
        ],
        answer:
          'Das Modul Variablen bildet den zentralen technischen Stammdatenkatalog Ihrer Defibeo-Umgebung. Hier pflegen Sie Ihre offiziellen Kataloge für Defibrillator-Modelle, Wandkästen, Elektroden- und Batteriemodelle samt Marken und technischen Eigenschaften.\n\nDieser Stammdatenkatalog speist automatisch alle Formulare im Büro und in der Techniker-Webapp, um eine schnelle, standardisierte und fehlerfreie Erfassung sicherzustellen.',
      },
      {
        id: 'messagerie',
        label: 'Nachrichten',
        defaultQuestion: 'Wie funktioniert der interne Chat zwischen Büro und Technikern?',
        suggestions: [
          'Intelligenter Kurzbefehl „/“?',
          'Teilen von Defibrillator-Karten und Berichten?',
          'Versand von Fotos und Dokumenten?',
          'Echtzeit-Synchronisation?',
        ],
        answer:
          'Der integrierte Nachrichtendienst verbindet Innendienst und Außendiensttechniker in Echtzeit, ohne auf unsichere externe Apps zurückzugreifen. Er unterstützt den Versand von Fotos, Dokumenten sowie Online-Statusanzeigen.\n\nDas Highlight ist der intelligente Befehl „/“: Durch Eingabe von „/“ im Nachrichtenfeld können Sie mit einem Klick eine interaktive Defibrillator-Karte, einen Kunden, einen Wartungsbericht oder einen FSM-Auftrag einfügen.',
      },
      {
        id: 'situation-temps-reel',
        label: 'Echtzeit-Lagebild',
        defaultQuestion: 'Was bieten die Ansicht Echtzeit-Lagebild und der TV-Wandbildschirm-Modus?',
        suggestions: [
          'Live-Kartenansicht der Einsätze?',
          'Fortschritt der Tagestouren?',
          'Vollbild- / TV-Projektionsmodus?',
          'Anzeige dringender Service-Warnungen?',
        ],
        answer:
          'Das Modul Echtzeit-Lagebild fungiert als operative Leitstelle. Es zeigt auf einer interaktiven Karte live die Position und den Fortschritt der Tageseinsätze, Leistungskennzahlen (erledigte, laufende und verbleibende Stationen) sowie prioritäre Warnmeldungen.\n\nEin kontraststarker TV-Projektionsmodus ermöglicht die dauerhafte Anzeige auf Wandbildschirmen in Ihrer Disposition.',
      },
      {
        id: 'webapp-technicien',
        label: 'Techniker-Webapp',
        defaultQuestion: 'Welche Funktionen bietet die Techniker-Webapp auf dem Smartphone?',
        suggestions: [
          'Tourenplan und GPS-Navigation?',
          'Optischer Kamera-Scan von Barcodes und Chargen?',
          'Erfassung von Kassenbelegen / Spesen?',
          'Ist die Webapp in den Tarifen enthalten?',
        ],
        answer:
          'Die in allen Defibeo-Tarifen enthaltene Techniker-Webapp bietet eine flüssige mobile Oberfläche für den Außendienst: Einsicht in den FSM-Tourenplan, Start der GPS-Navigation, geführte Eingabe der Wartungsberichte mit Kamera-Scan für Seriennummern und Barcodes (DataMatrix/EAN) sowie Verwaltung des Fahrzeugbestands.\n\nZudem sind Zeiterfassung, Spesenerfassung (Kassenbeleg per Foto) und Team-Chat direkt integriert.',
      },
      {
        id: 'portail-clients',
        label: 'Kundenportal',
        defaultQuestion: 'Was können Ihre Endkunden in ihrem Kundenportal tun?',
        suggestions: [
          'Standortübergreifende Bestandsübersicht?',
          'Download der PDF-Wartungsberichte?',
          'Rückmeldung zu Eigenkontrollen?',
          'Eröffnung von Support-Tickets?',
        ],
        answer:
          'Das Kundenportal bietet Ihren Endkunden (Kommunen, Unternehmen, Filialbetriebe) ein sicheres 24/7-Extranet. Dort sehen sie Karte und Konformitätsstatus all ihrer Defibrillatoren ein, laden PDF-Einsatzberichte herunter und greifen auf ihr digitales Wartungsbuch zu.\n\nDarüber hinaus können Kunden regelmäßige Eigenkontrollen bestätigen und in wenigen Sekunden eine Störung oder Serviceanfrage melden.',
      },
      {
        id: 'ressources-ged',
        label: 'Ressourcen & DMS',
        defaultQuestion: 'Wie funktioniert das Modul Ressourcen & DMS (Dokumentenmanagementsystem)?',
        suggestions: [
          'Zentralisierung technischer Handbücher?',
          'Zugriff über die Techniker-Webapp?',
          'Archivierung von Zertifikaten und Verträgen?',
          'Schulungsvideos und Leitfäden?',
        ],
        answer:
          'Das Modul Ressourcen & DMS zentralisiert Ihre gesamte Dokumenten- und Rechtsbibliothek: Herstellerhandbücher je Defibrillator-Modell, technische Verfahrensanweisungen, Konformitätszertifikate, Vertragsdokumente und Videoanleitungen.\n\nJedes Dokument ist strukturiert abgelegt, sofort durchsuchbar und sowohl im Büro als auch unterwegs in der Techniker-Webapp abrufbar.',
      },
      {
        id: 'extension-eduxeo',
        label: 'Erweiterung Eduxeo',
        defaultQuestion: 'Was umfasst die Erweiterung Eduxeo für Schulungen und Teilnehmerlisten?',
        suggestions: [
          'Verwaltung von Kursen und Teilnehmern?',
          'Digitale Anwesenheitslisten?',
          'Automatische Zertifikatserstellung?',
          'Was kostet die Erweiterung Eduxeo?',
        ],
        answer:
          'Die Erweiterung Eduxeo integriert ein komplettes Schulungsmodul direkt in Defibeo (Defibrillator-Einweisung, Erste-Hilfe-Kurse, Sensibilisierung): Planung von Schulungsterminen, Teilnehmerverwaltung, digitale Unterschrift auf Anwesenheitslisten und automatische Erstellung von Teilnahmebescheinigungen.\n\nEduxeo kann in jedem Tarif gegen eine einmalige Gebühr von 700 € inkl. MwSt. beim Lizenzerwerb aktiviert werden (ohne monatliche Zusatzkosten).',
      },
      {
        id: 'extension-extincteo',
        label: 'Erweiterung Extincteo',
        defaultQuestion: 'Was umfasst die Erweiterung Extincteo für die Wartung von Feuerlöschern?',
        suggestions: [
          'Verwaltung von Feuerlöscher-Beständen?',
          'Kombinierte FSM-Touren und Brandschutzberichte?',
          'Bündelung mit dem Defibrillator-Bestand?',
          'Was kostet die Erweiterung Extincteo?',
        ],
        answer:
          'Die Erweiterung Extincteo erweitert die FSM- und Instandhaltungsfunktionen von Defibeo auf die Verwaltung und regelmäßige Prüfung von Feuerlöschern und Brandschutzausrüstung. Ihre Techniker steuern Defibrillator- und Feuerlöscher-Termine über eine einzige Oberfläche, erfassen Prüfberichte und nutzen ein gemeinsames Kundenportal.\n\nExtincteo ist als Option in allen Tarifen zum Einmalpreis von 1.000 € inkl. MwSt. erhältlich (ohne zusätzliches Monatsabo).',
      },
    ],
  },

  Português: {
    htmlLang: 'pt',
    seoTitle: 'Defibeo — Software de Manutenção, FSM & Gestão de Desfibrilhadores',
    seoDescription:
      'Descubra o Defibeo, o software tudo-em-um para a gestão de parques de desfibrilhadores, planeamento de rotas FSM, relatórios de manutenção e aplicação móvel para técnicos.',
    mainAriaLabel: 'Apresentação oficial e preços do software Defibeo',
    logoPillText: 'Software Defibeo',
    logoAriaLabel: 'Software Defibeo — Início',
    logoAlt: 'Ícone Defibeo',
    langSelectAriaLabel: 'Escolher idioma',
    loginButtonText: 'Iniciar sessão',
    loginButtonAriaLabel: 'Iniciar sessão no software Defibeo',
    heroPrefix: 'Software de gestão líder para',
    heroTypingPhrases: ['as intervenções', 'a gestão integrada', 'a rastreabilidade'],
    heroSuffix: 'de desfibrilhadores',
    contactButtonText: 'Contacte-nos',
    footerCopyright: '© 2026 Defibeo. Uma solução editada pela Deroesch. Todos os direitos reservados.',
    rightSectionAriaLabel: 'Assistente IA interativo Defibeo — Questões e funcionalidades',
    thinkingText: 'A refletir…',
    aiInitialTitle: 'Uma pergunta, uma resposta',
    aiInitialSubtitle:
      'Selecione um tópico ou coloque diretamente a sua questão sobre as funcionalidades e capacidades do software Defibeo.',
    newQuestionButtonText: 'Nova pergunta',
    topicsLabel: 'Tópicos:',
    topicsGroupAriaLabel: 'Tópicos Defibeo',
    inputPlaceholder: 'Coloque a sua questão sobre o Defibeo...',
    inputAriaLabel: 'Coloque a sua questão sobre o Defibeo',
    sendButtonAriaLabel: 'Enviar questão',
    aiDisclaimer:
      'A Defibeo Intelligence é uma IA e pode cometer erros. Contacte-nos para mais informações.',
    contactSuccessTitle: 'O seu pedido foi registado com sucesso.',
    contactSuccessMessagePrefix:
      'Um especialista Defibeo entrará em contacto consigo muito brevemente para o acompanhar. Também nos pode contactar diretamente através de ',
    closeButtonText: 'Fechar',
    fieldNameLabel: 'Nome completo *',
    fieldNamePlaceholder: 'Ex.: João Silva',
    fieldCompanyLabel: 'Empresa',
    fieldCompanyPlaceholder: 'Ex.: Medical360',
    fieldEmailLabel: 'Email profissional *',
    fieldEmailPlaceholder: 'Ex.: contacto@empresa.pt',
    fieldPhoneLabel: 'Telefone',
    fieldPhonePlaceholder: 'Ex.: +351 912 345 678',
    fieldMessageLabel: 'Mensagem *',
    fieldMessagePlaceholder: 'Indique a dimensão do seu parque ou as suas questões...',
    submitButtonText: 'Enviar',
    submittingButtonText: 'A enviar...',
    otherOptionsLabel: 'Outras opções:',
    fallbackAiAnswer:
      'O Defibeo reúne numa interface única todos os seus módulos operacionais: Relatórios & Manutenção (GMAO), Intervenções & FSM, Rastreabilidade & Conformidade, Suporte ao Cliente, CRM, Satisfação, Stocks, Tempos de Trabalho, Variáveis, Mensagens Internas, Situação em Tempo Real, Webapp Técnico, Portal de Clientes, Recursos & GED, bem como as extensões Eduxeo e Extincteo.',
    topics: [
      {
        id: 'offres-tarifs',
        label: 'Planos & Preços',
        defaultQuestion: 'Quais são os planos e preços (com IVA) do software Defibeo?',
        suggestions: [
          'Detalhe dos 3 planos com IVA?',
          'Preço das extensões Eduxeo & Extincteo?',
          'Desconto na subscrição anual?',
          'A Webapp Técnico está incluída?',
        ],
        answer:
          'O Defibeo é disponibilizado em 3 planos com IVA incluído que abrangem todas as funcionalidades da plataforma e a Webapp Técnico:\n• Plano 1 (até 500 desfibrilhadores · 1 utilizador): Licença de 1 500€ c/ IVA e depois 150€ c/ IVA/mês (ou 1 500€ c/ IVA/ano).\n• Plano 2 (até 4 000 desfibrilhadores · 6 admins + 6 técnicos): Licença de 3 000€ c/ IVA e depois 300€ c/ IVA/mês (ou 3 000€ c/ IVA/ano).\n• Plano 3 (desfibrilhadores e utilizadores ilimitados): Licença de 6 000€ c/ IVA e depois 600€ c/ IVA/mês (ou 6 700€ c/ IVA/ano).\n\nOpções de pagamento único (sem custo mensal adicional): Extensão Eduxeo (+700€ c/ IVA) e Extensão Extincteo (+1 000€ c/ IVA).',
      },
      {
        id: 'inscription-deploiement',
        label: 'Adesão & Implementação',
        defaultQuestion: 'Como decorrem a adesão, a migração de dados e a implementação do Defibeo?',
        suggestions: [
          'Importação do meu parque Excel existente?',
          'Prazo de entrada em funcionamento?',
          'Acompanhamento e formação das equipas?',
          'Personalização com as cores da minha empresa?',
        ],
        answer:
          'A adesão e a implementação do seu ambiente Defibeo são rápidas e chave-na-mão:\n• Abertura do seu ambiente dedicado: criação e personalização da sua plataforma assim que o plano é validado.\n• Migração e importação do parque: importação assistida dos seus desfibrilhadores, clientes, contratos e datas de validade (baterias, elétrodos) a partir de ficheiros Excel ou da sua ferramenta atual.\n• Arranque & acompanhamento: configuração das contas de administrador, da Webapp Técnico e dos acessos ao Portal de Clientes para utilização imediata.',
      },
      {
        id: 'rapports-gmao',
        label: 'Relatórios & Manutenção',
        defaultQuestion: 'Como funcionam os relatórios de intervenção e a manutenção (GMAO) no Defibeo?',
        suggestions: [
          'Geração de PDF com traçado ECG?',
          'Gestão de equipamentos de empréstimo?',
          'Validação por assinatura ou código PIN?',
          'Revisão antes do envio ao cliente?',
        ],
        answer:
          'O módulo Relatórios & Manutenção do Defibeo gera automaticamente relatórios de intervenção em PDF normalizados e com carimbo temporal: controlos visuais e funcionais, teste de choque e traçado ECG, fotografias de instalação, gestão completa de equipamentos de empréstimo (com alerta ativo enquanto o empréstimo decorre) e validação no local por assinatura tátil ou código PIN do cliente.\n\nCada relatório pode ser revisto no escritório antes da validação final, atualiza automaticamente as datas de validade do desfibrilhador e é enviado instantaneamente ao cliente.',
      },
      {
        id: 'interventions-fsm',
        label: 'Intervenções & FSM',
        defaultQuestion: 'Como é que o Defibeo gere o planeamento de intervenções e rotas FSM?',
        suggestions: [
          'Filtragem por região e código postal?',
          'Campanhas de aviso prévio ao cliente?',
          'Otimização de itinerários?',
          'Atribuição em massa aos técnicos?',
        ],
        answer:
          'O motor FSM (Field Service Management) centraliza o planeamento das suas manutenções preventivas e corretivas. Filtre o seu parque por região, código postal, cliente ou prazo de validade (30/90 dias) e crie e atribua rotas otimizadas aos seus técnicos em poucos cliques.\n\nO Defibeo integra também campanhas de notificação de visita com acompanhamento das respostas dos clientes, visualização cartográfica dos itinerários e sincronização em tempo real com a Webapp Técnico.',
      },
      {
        id: 'tracabilite',
        label: 'Rastreabilidade',
        defaultQuestion: 'Como é assegurada a rastreabilidade regulamentar do parque de desfibrilhadores?',
        suggestions: [
          'Controlo de lotes de baterias e elétrodos?',
          'Cálculo da taxa de conformidade?',
          'Campanhas de Autovigilância?',
          'Exportações regulamentares normalizadas?',
        ],
        answer:
          'O Defibeo assegura uma rastreabilidade unitária exaustiva de cada desfibrilhador e equipamento: números de série, localização exata, modelos de armários, números de lote e datas de validade de baterias e elétrodos (adultos e pediátricos).\n\nA plataforma calcula continuamente a taxa de conformidade do parque, aciona alertas preventivos automáticos, organiza campanhas mensais de Autovigilância por email e produz exportações normalizadas.',
      },
      {
        id: 'support-clients',
        label: 'Suporte ao Cliente',
        defaultQuestion: 'Como funciona o módulo Suporte ao Cliente e a gestão de tickets de assistência?',
        suggestions: [
          'Abertura de ticket por código QR?',
          'Declaração de desfibrilhador utilizado?',
          'Transformação em missão FSM?',
          'Acompanhamento dos estados Novo / Em curso / Resolvido?',
        ],
        answer:
          'O módulo Suporte ao Cliente centraliza todos os pedidos de assistência e ocorrências: desfibrilhador utilizado em emergência, anomalia luminosa, armário danificado ou encomenda de consumíveis. Os tickets podem ser criados pelos clientes no Portal de Clientes ou ao digitalizar o código QR afixado no aparelho.\n\nAs suas equipas acompanham o progresso (Novo, Em curso, Resolvido), lançam uma intervenção FSM ou processo CRM num clique e notificam automaticamente o cliente em cada etapa.',
      },
      {
        id: 'crm',
        label: 'CRM',
        defaultQuestion: 'Quais são as funcionalidades do módulo CRM integrado no Defibeo?',
        suggestions: [
          'Gestão de orçamentos e encomendas?',
          'Acompanhamento de contratos de manutenção?',
          'Follow-ups comerciais por email?',
          'Sincronização contabilística Pennylane?',
        ],
        answer:
          'O CRM empresarial do Defibeo reúne o acompanhamento de prospetos, clientes multi-site, contratos de manutenção e oportunidades comerciais. Elabore e converta orçamentos e notas de encomenda diretamente na interface, registe o histórico de contactos e agende lembretes por email.\n\nO módulo está nativamente ligado ao parque técnico do cliente e dispõe de sincronização com a faturação (incluindo integração Pennylane).',
      },
      {
        id: 'satisfaction',
        label: 'Satisfação',
        defaultQuestion: 'Como é que o Defibeo mede a satisfação do cliente após as intervenções?',
        suggestions: [
          'Envio automático de questionário?',
          'Classificação por estrelas e comentários?',
          'Ligação direta ao relatório de manutenção?',
          'Monitorização da qualidade por técnico?',
        ],
        answer:
          'O módulo Satisfação permite medir continuamente a qualidade percecionada das suas intervenções no terreno. Após uma manutenção, o cliente acede a um formulário de avaliação simples onde pode transferir o seu relatório PDF, atribuir uma classificação por estrelas e deixar um comentário.\n\nCada avaliação fica automaticamente associada à referência da intervenção e ao técnico responsável, com cálculo da pontuação média e consulta imediata dos detalhes da missão.',
      },
      {
        id: 'stocks',
        label: 'Stocks',
        defaultQuestion: 'Como funciona a gestão de stocks, viaturas e expedições?',
        suggestions: [
          'Stock central e stocks de viaturas?',
          'Rastreabilidade dos stocks distribuídos?',
          'Compras a fornecedores e expedições?',
          'Inventários dos técnicos?',
        ],
        answer:
          'O Defibeo gere toda a sua cadeia logística através de três vistas complementares: o Stock Central, os Stocks de Viaturas atribuídos a cada técnico e o histórico de Stocks Distribuídos durante as intervenções.\n\nAcompanhe quantidades, alertas de rutura, números de lote e datas de validade, gira compras a fornecedores e expedições (com detalhe de embalamento) e realize inventários diretamente a partir da Webapp ou do back-office.',
      },
      {
        id: 'temps',
        label: 'Tempos',
        defaultQuestion: 'Como funciona o registo de tempos de trabalho e picagens de ponto no Defibeo?',
        suggestions: [
          'Picagem de ponto na Webapp móvel?',
          'Gestão de pausas e amplitudes diárias?',
          'Folhas de horas por colaborador?',
          'Exportação de horas para processamento salarial?',
        ],
        answer:
          'O módulo Tempos assegura o acompanhamento horário rigoroso dos seus técnicos e colaboradores. A partir da Webapp móvel ou do computador, as equipas registam o início de turno, pausas e fim de dia num clique.\n\nOs responsáveis dispõem de um painel consolidado que calcula automaticamente as horas trabalhadas, amplitudes diárias e acumulados semanais ou mensais, com exportação direta para recursos humanos e salários.',
      },
      {
        id: 'variables',
        label: 'Variáveis',
        defaultQuestion: 'Para que serve o módulo Variáveis na configuração do Defibeo?',
        suggestions: [
          'Catálogo de modelos de desfibrilhadores?',
          'Modelos de baterias e elétrodos?',
          'Modelos de armários e vida útil?',
          'Padronização dos registos no terreno?',
        ],
        answer:
          'O módulo Variáveis constitui a base técnica central do seu ambiente Defibeo. Nele configura os seus catálogos oficiais de modelos de desfibrilhadores, modelos de armários, modelos de elétrodos e modelos de baterias, com as respetivas marcas e características.\n\nEste repositório alimenta automaticamente todos os formulários do escritório e da Webapp Técnico para garantir uma introdução de dados rápida, padronizada e sem erros.',
      },
      {
        id: 'messagerie',
        label: 'Mensagens',
        defaultQuestion: 'Como funcionam as Mensagens internas entre o escritório e os técnicos?',
        suggestions: [
          'Atalho inteligente « / »?',
          'Partilha de fichas de desfibrilhadores e relatórios?',
          'Envio de fotografias e documentos?',
          'Sincronização em tempo real?',
        ],
        answer:
          'As Mensagens integradas ligam em tempo real as suas equipas administrativas e os técnicos no terreno, sem recorrer a aplicações externas não seguras. Suportam o envio de fotografias, documentos e indicadores de presença.\n\nA sua grande vantagem é o comando inteligente « / »: ao digitar « / » no campo de mensagem, pode citar e inserir num clique um cartão interativo de Desfibrilhador, Cliente, Relatório de Manutenção ou Missão FSM.',
      },
      {
        id: 'situation-temps-reel',
        label: 'Situação em Tempo Real',
        defaultQuestion: 'O que permite a vista Situação em Tempo Real e o modo ecrã TV?',
        suggestions: [
          'Cartografia em direto das operações?',
          'Acompanhamento do progresso das rotas?',
          'Modo Ecrã Inteiro / Projeção TV?',
          'Visualização de urgências de assistência?',
        ],
        answer:
          'O módulo Situação em Tempo Real funciona como uma verdadeira torre de controlo operacional. Apresenta num mapa interativo a posição e o avanço em direto das intervenções do dia, os indicadores de desempenho (visitas concluídas, em curso e restantes) e os alertas prioritários.\n\nInclui um modo de Projeção TV de elevada legibilidade concebido para exibição contínua nos ecrãs murais da sua sala de operações.',
      },
      {
        id: 'webapp-technicien',
        label: 'Webapp Técnico',
        defaultQuestion: 'Quais são as funcionalidades da Webapp Técnico no smartphone?',
        suggestions: [
          'Folha de rota e navegação GPS?',
          'Leitura ótica de códigos de barras e lotes?',
          'Registo de recibos e despesas?',
          'A Webapp está incluída nos preços?',
        ],
        answer:
          'Incluída nativamente em todos os planos Defibeo, a Webapp Técnico oferece uma interface móvel fluida pensada para o terreno: consulta da agenda de missões FSM, início de navegação GPS, preenchimento guiado de relatórios com leitura ótica por câmara de números de série e códigos de barras (DataMatrix/EAN) e gestão do stock da viatura.\n\nIntegra também a picagem de ponto, o registo de despesas (com fotografia do recibo) e as mensagens de equipa.',
      },
      {
        id: 'portail-clients',
        label: 'Portal de Clientes',
        defaultQuestion: 'O que podem fazer os seus clientes finais a partir do Portal de Clientes?',
        suggestions: [
          'Supervisão multi-site do parque?',
          'Transferência de relatórios PDF?',
          'Resposta aos controlos de Autovigilância?',
          'Abertura de tickets de assistência?',
        ],
        answer:
          'O Portal de Clientes oferece aos seus clientes finais (municípios, empresas, grandes contas multi-site) um espaço extranet seguro disponível 24h/24. Nele consultam o mapa e o estado de conformidade de todos os seus desfibrilhadores, transferem relatórios de intervenção em PDF e acedem ao registo de manutenção.\n\nPodem igualmente validar os controlos periódicos de Autovigilância e comunicar uma ocorrência ou pedido de assistência em poucos segundos.',
      },
      {
        id: 'ressources-ged',
        label: 'Recursos & GED',
        defaultQuestion: 'Como funciona o módulo Recursos & GED (Gestão Eletrónica de Documentos)?',
        suggestions: [
          'Centralização de manuais técnicos?',
          'Acesso a partir da Webapp Técnico?',
          'Arquivo de certificados e contratos?',
          'Vídeos e guias de formação?',
        ],
        answer:
          'O módulo Recursos & GED centraliza toda a sua biblioteca documental e regulamentar: manuais de fabricante por modelo de desfibrilhador, fichas de procedimentos técnicos, certificados de conformidade, documentos contratuais e suportes de vídeo.\n\nCada documento é classificado, pesquisável instantaneamente e acessível tanto pelos gestores no escritório como pelos técnicos em intervenção na Webapp móvel.',
      },
      {
        id: 'extension-eduxeo',
        label: 'Extensão Eduxeo',
        defaultQuestion: 'O que inclui a extensão Eduxeo dedicada a formações e folhas de presença?',
        suggestions: [
          'Gestão de sessões e formandos?',
          'Folhas de presença digitais?',
          'Geração automática de certificados?',
          'Qual é o preço da extensão Eduxeo?',
        ],
        answer:
          'A extensão Eduxeo integra diretamente no Defibeo um módulo completo de gestão de formações (iniciação ao uso do desfibrilhador, primeiros socorros, sensibilização): agendamento de sessões, gestão da lista de formandos, assinatura tátil de folhas de presença digitais e geração automática de certificados de formação.\n\nO Eduxeo pode ser ativado em qualquer plano mediante um pagamento único de 700€ c/ IVA na aquisição da licença (sem qualquer custo mensal adicional).',
      },
      {
        id: 'extension-extincteo',
        label: 'Extensão Extincteo',
        defaultQuestion: 'O que inclui a extensão Extincteo para a manutenção de extintores?',
        suggestions: [
          'Gestão do parque de extintores?',
          'Rotas FSM e relatórios de segurança contra incêndios?',
          'Unificação com o parque de desfibrilhadores?',
          'Qual é o preço da extensão Extincteo?',
        ],
        answer:
          'A extensão Extincteo alarga a potência do FSM e da manutenção Defibeo à gestão e verificação periódica de parques de extintores e equipamentos de segurança contra incêndios. Os seus técnicos gerem numa única interface as rotas de desfibrilhadores e extintores, preenchem relatórios de verificação regulamentar e partilham um Portal de Cliente unificado.\n\nO Extincteo está disponível como opção em todos os planos pelo custo único de 1 000€ c/ IVA (sem subscrição mensal suplementar).',
      },
    ],
  },

  Español: {
    htmlLang: 'es',
    seoTitle: 'Defibeo — Software GMAO, FSM & Gestión Integral de Desfibriladores',
    seoDescription:
      'Descubra Defibeo, el software todo en uno para la gestión integral de desfibriladores, planificación de rutas FSM, informes GMAO y aplicación móvil para técnicos.',
    mainAriaLabel: 'Presentación oficial y tarifas del software Defibeo',
    logoPillText: 'Software Defibeo',
    logoAriaLabel: 'Software Defibeo — Inicio',
    logoAlt: 'Icono Defibeo',
    langSelectAriaLabel: 'Elegir idioma',
    loginButtonText: 'Iniciar sesión',
    loginButtonAriaLabel: 'Iniciar sesión en el software Defibeo',
    heroPrefix: 'Software de gestión líder para',
    heroTypingPhrases: ['las intervenciones', 'la gestión integral', 'la trazabilidad'],
    heroSuffix: 'de desfibriladores',
    contactButtonText: 'Contáctenos',
    footerCopyright: '© 2026 Defibeo. Una solución editada por Deroesch. Todos los derechos reservados.',
    rightSectionAriaLabel: 'Asistente IA interactivo Defibeo — Preguntas y funcionalidades',
    thinkingText: 'Pensando…',
    aiInitialTitle: 'Una pregunta, una respuesta',
    aiInitialSubtitle:
      'Seleccione un tema o plantee directamente su pregunta sobre las funcionalidades y capacidades del software Defibeo.',
    newQuestionButtonText: 'Nueva pregunta',
    topicsLabel: 'Temas:',
    topicsGroupAriaLabel: 'Temas Defibeo',
    inputPlaceholder: 'Haga su pregunta sobre Defibeo...',
    inputAriaLabel: 'Haga su pregunta sobre Defibeo',
    sendButtonAriaLabel: 'Enviar pregunta',
    aiDisclaimer:
      'Defibeo Intelligence es una IA y puede cometer errores. Póngase en contacto con nosotros para obtener más información.',
    contactSuccessTitle: 'Su solicitud ha sido registrada correctamente.',
    contactSuccessMessagePrefix:
      'Un especialista de Defibeo se pondrá en contacto con usted muy pronto para acompañarle. También puede escribirnos directamente a ',
    closeButtonText: 'Cerrar',
    fieldNameLabel: 'Nombre y apellidos *',
    fieldNamePlaceholder: 'Ej.: Juan Pérez',
    fieldCompanyLabel: 'Empresa',
    fieldCompanyPlaceholder: 'Ej.: Medical360',
    fieldEmailLabel: 'Correo profesional *',
    fieldEmailPlaceholder: 'Ej.: contacto@empresa.es',
    fieldPhoneLabel: 'Teléfono',
    fieldPhonePlaceholder: 'Ej.: +34 612 345 678',
    fieldMessageLabel: 'Mensaje *',
    fieldMessagePlaceholder: 'Indique el tamaño de su parque de desfibriladores o sus preguntas...',
    submitButtonText: 'Enviar',
    submittingButtonText: 'Enviando...',
    otherOptionsLabel: 'Otras opciones:',
    fallbackAiAnswer:
      'Defibeo reúne en una única interfaz todos sus módulos de negocio: Informes y GMAO, Intervenciones y FSM, Trazabilidad y Conformidad, Soporte a Clientes, CRM, Satisfacción, Stocks, Control Horario, Variables, Mensajería Interna, Situación en Tiempo Real, Webapp Técnico, Portal de Clientes, Recursos y GED, así como las extensiones Eduxeo y Extincteo.',
    topics: [
      {
        id: 'offres-tarifs',
        label: 'Planes y Tarifas',
        defaultQuestion: '¿Cuáles son los planes y tarifas (IVA incluido) del software Defibeo?',
        suggestions: [
          '¿Detalle de los 3 planes con IVA?',
          '¿Precio de las extensiones Eduxeo y Extincteo?',
          '¿Descuento en la suscripción anual?',
          '¿Está incluida la Webapp Técnico?',
        ],
        answer:
          'Defibeo se ofrece en 3 planes con IVA incluido que incorporan todas las funcionalidades de la plataforma y la Webapp Técnico:\n• Plan 1 (hasta 500 desfibriladores · 1 usuario): Licencia de 1.500€ IVA incl. y luego 150€ IVA incl./mes (o 1.500€ IVA incl./año).\n• Plan 2 (hasta 4.000 desfibriladores · 6 admins + 6 técnicos): Licencia de 3.000€ IVA incl. y luego 300€ IVA incl./mes (o 3.000€ IVA incl./año).\n• Plan 3 (desfibriladores y usuarios ilimitados): Licencia de 6.000€ IVA incl. y luego 600€ IVA incl./mes (o 6.700€ IVA incl./año).\n\nOpciones de pago único (sin coste mensual adicional): Extensión Eduxeo (+700€ IVA incl.) y Extensión Extincteo (+1.000€ IVA incl.).',
      },
      {
        id: 'inscription-deploiement',
        label: 'Alta y Despliegue',
        defaultQuestion: '¿Cómo se desarrollan el alta, la migración de datos y el despliegue de Defibeo?',
        suggestions: [
          '¿Importación de mi parque Excel actual?',
          '¿Plazo de puesta en marcha?',
          '¿Acompañamiento y formación de equipos?',
          '¿Personalización con la imagen de mi empresa?',
        ],
        answer:
          'El alta y el despliegue de su entorno Defibeo son rápidos y llave en mano:\n• Apertura de su entorno dedicado: creación y personalización de su plataforma desde la validación de su plan.\n• Migración e importación de su parque: importación asistida de sus desfibriladores, clientes, contratos y fechas de caducidad (baterías, electrodos) desde sus archivos Excel o herramienta actual.\n• Puesta en marcha y acompañamiento: configuración de las cuentas de administrador, de la Webapp Técnico y de los accesos al Portal de Clientes para una explotación inmediata.',
      },
      {
        id: 'rapports-gmao',
        label: 'Informes y GMAO',
        defaultQuestion: '¿Cómo funcionan los informes de intervención y la GMAO en Defibeo?',
        suggestions: [
          '¿Generación PDF con trazado ECG?',
          '¿Gestión de equipos de préstamo?',
          '¿Validación por firma o código PIN?',
          '¿Revisión en oficina antes del envío al cliente?',
        ],
        answer:
          'El módulo Informes y GMAO de Defibeo genera automáticamente informes de intervención PDF normalizados y con sello de tiempo: controles visuales y funcionales, prueba de descarga y trazado ECG, fotos de instalación, gestión completa de equipos en préstamo (con alerta activa mientras dura el préstamo) y validación in situ mediante firma táctil o código PIN del cliente.\n\nCada informe puede revisarse o corregirse en la oficina antes de su validación final, actualiza automáticamente las fechas de caducidad del desfibrilador y se envía al instante al cliente.',
      },
      {
        id: 'interventions-fsm',
        label: 'Intervenciones y FSM',
        defaultQuestion: '¿Cómo gestiona Defibeo la planificación de intervenciones y rutas FSM?',
        suggestions: [
          '¿Filtrado por zona y código postal?',
          '¿Campañas de aviso previo al cliente?',
          '¿Optimización de itinerarios?',
          '¿Asignación masiva a los técnicos?',
        ],
        answer:
          'El motor FSM (Field Service Management) centraliza la planificación de sus mantenimientos preventivos y correctivos. Filtre su parque por provincia, código postal, cliente o próximo vencimiento (30/90 días) y cree y asigne rutas optimizadas a sus técnicos en pocos clics.\n\nDefibeo integra también campañas de preaviso con seguimiento de respuestas de clientes, visualización cartográfica de itinerarios y sincronización en tiempo real con la Webapp Técnico.',
      },
      {
        id: 'tracabilite',
        label: 'Trazabilidad',
        defaultQuestion: '¿Cómo se garantiza la trazabilidad reglamentaria del parque de desfibriladores?',
        suggestions: [
          '¿Seguimiento de lotes de baterías y electrodos?',
          '¿Cálculo de la tasa de conformidad?',
          '¿Campañas de Autovigilancia?',
          '¿Exportaciones reglamentarias normalizadas?',
        ],
        answer:
          'Defibeo garantiza una trazabilidad unitaria exhaustiva de cada desfibrilador y equipamiento: números de serie, ubicación exacta, modelos de vitrinas, números de lote y fechas de caducidad de baterías y electrodos (adultos y pediátricos).\n\nLa plataforma calcula continuamente la tasa de conformidad del parque, lanza alertas preventivas automáticas, orquesta campañas mensuales de Autovigilancia por correo electrónico y genera exportaciones normalizadas.',
      },
      {
        id: 'support-clients',
        label: 'Soporte a Clientes',
        defaultQuestion: '¿Cómo funciona el módulo de Soporte a Clientes y la gestión de tickets SAT?',
        suggestions: [
          '¿Apertura de ticket mediante código QR?',
          '¿Declaración de desfibrilador utilizado?',
          '¿Conversión en misión FSM?',
          '¿Seguimiento de estados Nuevo / En curso / Resuelto?',
        ],
        answer:
          'El módulo Soporte a Clientes centraliza todas las solicitudes de asistencia e incidencias SAT: desfibrilador utilizado en una emergencia, anomalía de indicador, vitrina dañada o pedido de consumibles. Los clientes pueden crear tickets desde su Portal de Clientes o escaneando el código QR del dispositivo.\n\nSus equipos siguen el estado de avance (Nuevo, En curso, Resuelto), lanzan una intervención FSM o expediente CRM en un clic y notifican automáticamente al cliente en cada etapa.',
      },
      {
        id: 'crm',
        label: 'CRM',
        defaultQuestion: '¿Cuáles son las funcionalidades del módulo CRM integrado en Defibeo?',
        suggestions: [
          '¿Gestión de presupuestos y pedidos?',
          '¿Seguimiento de contratos de mantenimiento?',
          '¿Recordatorios comerciales por email?',
          '¿Sincronización contable con Pennylane?',
        ],
        answer:
          'El CRM especializado de Defibeo agrupa el seguimiento de sus prospectos, clientes multisede, contratos de mantenimiento y oportunidades comerciales. Redacte y convierta presupuestos y pedidos directamente en la interfaz, registre el historial de conversaciones y programe recordatorios por correo.\n\nEl módulo está conectado de forma nativa al parque técnico del cliente e incluye sincronización con su facturación (incluida la integración con Pennylane).',
      },
      {
        id: 'satisfaction',
        label: 'Satisfacción',
        defaultQuestion: '¿Cómo mide Defibeo la satisfacción del cliente tras las intervenciones?',
        suggestions: [
          '¿Envío automático de cuestionario?',
          '¿Valoración por estrellas y comentarios?',
          '¿Vinculación con el informe GMAO?',
          '¿Seguimiento de calidad por técnico?',
        ],
        answer:
          'El módulo Satisfacción le permite medir de forma continua la calidad percibida de sus intervenciones en campo. Al finalizar un mantenimiento, el cliente accede a un formulario de evaluación claro que le permite descargar su informe PDF, otorgar una puntuación por estrellas y dejar un comentario.\n\nCada opinión se vincula automáticamente a la referencia de la intervención y al técnico asignado, calculando la nota media de satisfacción con acceso instantáneo a los detalles de la misión.',
      },
      {
        id: 'stocks',
        label: 'Stocks',
        defaultQuestion: '¿Cómo funciona la gestión de stocks, almacenes en vehículos y envíos?',
        suggestions: [
          '¿Stock central y stocks en vehículos?',
          '¿Trazabilidad de consumibles instalados?',
          '¿Compras a proveedores y expediciones?',
          '¿Inventarios de técnicos?',
        ],
        answer:
          'Defibeo dirige toda su cadena logística mediante tres vistas complementarias: el Stock Central, los Stocks en Vehículos asignados a cada técnico y el historial de Stocks Distribuidos durante las intervenciones.\n\nSupervise cantidades, umbrales de alerta, números de lote y fechas de caducidad, gestione compras a proveedores y envíos (con detalle de embalaje) y realice inventarios directamente desde la Webapp o el back-office.',
      },
      {
        id: 'temps',
        label: 'Control Horario',
        defaultQuestion: '¿Cómo funciona el seguimiento del tiempo de trabajo y fichajes en Defibeo?',
        suggestions: [
          '¿Fichaje desde la Webapp móvil?',
          '¿Gestión de pausas y jornada diaria?',
          '¿Hojas de horas por empleado?',
          '¿Exportación de horas para nóminas?',
        ],
        answer:
          'El módulo Control Horario garantiza el seguimiento horario preciso de sus técnicos y colaboradores. Desde su Webapp móvil o su puesto, los equipos registran el inicio de jornada, pausas y fin de servicio en un clic.\n\nLos responsables disponen de un panel consolidado que calcula automáticamente las horas trabajadas, amplitudes diarias y acumulados semanales o mensuales, con exportación directa para recursos humanos y nóminas.',
      },
      {
        id: 'variables',
        label: 'Variables',
        defaultQuestion: '¿Para qué sirve el módulo Variables en la configuración de Defibeo?',
        suggestions: [
          '¿Catálogo de modelos de desfibriladores?',
          '¿Modelos de baterías y electrodos?',
          '¿Modelos de vitrinas y vida útil?',
          '¿Estandarización de datos en campo?',
        ],
        answer:
          'El módulo Variables constituye el catálogo técnico central de su entorno Defibeo. En él configura sus catálogos oficiales de modelos de desfibriladores, modelos de vitrinas, modelos de electrodos y modelos de baterías, con sus marcas y características asociadas.\n\nEste repositorio alimenta automáticamente todos los formularios de oficina y de la Webapp Técnico para garantizar una introducción de datos rápida, estandarizada y sin errores.',
      },
      {
        id: 'messagerie',
        label: 'Mensajería',
        defaultQuestion: '¿Cómo funciona la Mensajería interna entre la oficina y los técnicos?',
        suggestions: [
          '¿Atajo inteligente « / »?',
          '¿Compartir fichas de desfibriladores e informes?',
          '¿Envío de fotos y documentos?',
          '¿Sincronización en tiempo real?',
        ],
        answer:
          'La Mensajería integrada conecta en tiempo real a sus equipos administrativos y a sus técnicos en campo, sin recurrir a aplicaciones externas no seguras. Admite el envío de fotos, documentos e indicadores de presencia.\n\nSu gran ventaja es el comando inteligente « / »: al escribir « / » en el campo de mensaje, puede citar e insertar en un clic una tarjeta interactiva de Desfibrilador, Cliente, Informe GMAO o Misión FSM.',
      },
      {
        id: 'situation-temps-reel',
        label: 'Situación en Tiempo Real',
        defaultQuestion: '¿Qué ofrece la vista Situación en Tiempo Real y el modo pantalla TV?',
        suggestions: [
          '¿Mapa en vivo de las operaciones?',
          '¿Seguimiento del avance de las rutas?',
          '¿Modo Pantalla Completa / Proyección TV?',
          '¿Visualización de urgencias SAT?',
        ],
        answer:
          'El módulo Situación en Tiempo Real es una auténtica torre de control operativa. Muestra en un mapa interactivo la posición y el avance en directo de las intervenciones del día, los indicadores de rendimiento (visitas realizadas, en curso y pendientes) y las alertas prioritarias.\n\nIncorpora un modo de Proyección TV de alta legibilidad diseñado para mostrarse de forma continua en las pantallas murales de su centro de supervisión.',
      },
      {
        id: 'webapp-technicien',
        label: 'Webapp Técnico',
        defaultQuestion: '¿Cuáles son las funcionalidades de la Webapp Técnico en smartphone?',
        suggestions: [
          '¿Hoja de ruta y navegación GPS?',
          '¿Escaneo óptico de códigos de barras y lotes?',
          '¿Registro de tickets de gastos?',
          '¿Está incluida la Webapp en las tarifas?',
        ],
        answer:
          'Incluida de serie en todos los planes de Defibeo, la Webapp Técnico ofrece una interfaz móvil fluida pensada para el terreno: consulta de la agenda de misiones FSM, inicio de ruta GPS, cumplimentación guiada de informes GMAO con lectura óptica por cámara de números de serie y códigos de barras (DataMatrix/EAN) y gestión del stock del vehículo.\n\nTambién integra el fichaje horario, la declaración de gastos (tickets con foto del justificante) y la mensajería de equipo.',
      },
      {
        id: 'portail-clients',
        label: 'Portal de Clientes',
        defaultQuestion: '¿Qué pueden hacer sus clientes finales desde su Portal de Clientes?',
        suggestions: [
          '¿Supervisión multisede del parque?',
          '¿Descarga de informes PDF?',
          '¿Respuesta a controles de Autovigilancia?',
          '¿Apertura de tickets de asistencia?',
        ],
        answer:
          'El Portal de Clientes ofrece a sus clientes finales (ayuntamientos, empresas, grandes cuentas multisede) un espacio extranet seguro disponible 24/7. En él consultan el mapa y el estado de conformidad de todos sus desfibriladores, descargan sus informes de intervención en PDF y su libro de registro de mantenimiento.\n\nTambién pueden validar sus controles periódicos de Autovigilancia y declarar una incidencia o solicitud SAT en pocos segundos.',
      },
      {
        id: 'ressources-ged',
        label: 'Recursos y GED',
        defaultQuestion: '¿Cómo funciona el módulo Recursos y GED (Gestión Electrónica de Documentos)?',
        suggestions: [
          '¿Centralización de manuales técnicos?',
          '¿Acceso desde la Webapp Técnico?',
          '¿Archivo de certificados y contratos?',
          '¿Vídeos y guías de formación?',
        ],
        answer:
          'El módulo Recursos y GED centraliza toda su biblioteca documental y reglamentaria: manuales de fabricantes por modelo de desfibrilador, fichas de procedimientos técnicos, certificados de conformidad, documentos contractuales y soportes de vídeo.\n\nCada documento está clasificado, se puede buscar al instante y está disponible tanto para los gestores en la oficina como para los técnicos en intervención desde su Webapp móvil.',
      },
      {
        id: 'extension-eduxeo',
        label: 'Extensión Eduxeo',
        defaultQuestion: '¿Qué incluye la extensión Eduxeo dedicada a formaciones y hojas de firmas?',
        suggestions: [
          '¿Gestión de sesiones y alumnos?',
          '¿Hojas de asistencia digitales?',
          '¿Generación automática de certificados?',
          '¿Cuál es el precio de la extensión Eduxeo?',
        ],
        answer:
          'La extensión Eduxeo integra directamente en Defibeo un módulo completo de gestión de formaciones (iniciación al uso del desfibrilador, primeros auxilios, sensibilización): planificación de sesiones, gestión del listado de alumnos, firma táctil de hojas de asistencia digitales y generación automática de certificados de formación.\n\nEduxeo se puede activar en todos los planes mediante un pago único de 700€ IVA incl. al adquirir la licencia (sin ningún coste mensual adicional).',
      },
      {
        id: 'extension-extincteo',
        label: 'Extensión Extincteo',
        defaultQuestion: '¿Qué incluye la extensión Extincteo para el mantenimiento de extintores?',
        suggestions: [
          '¿Gestión del parque de extintores?',
          '¿Rutas FSM e informes GMAO contra incendios?',
          '¿Unificación con el parque de desfibriladores?',
          '¿Cuál es el precio de la extensión Extincteo?',
        ],
        answer:
          'La extensión Extincteo amplía la potencia del FSM y de la GMAO de Defibeo a la gestión y revisión periódica de parques de extintores y equipos de seguridad contra incendios. Sus técnicos gestionan en una misma interfaz sus rutas de desfibriladores y extintores, completan sus informes de revisión reglamentaria y comparten un Portal de Cliente unificado.\n\nExtincteo está disponible como opción en todos los planes por un coste único de 1.000€ IVA incl. (sin suscripción mensual adicional).',
      },
    ],
  },
};

function buildSimulatedAiResponse(
  questionText: string,
  language: SupportedLanguage = 'Français'
): { answer: string; topicId: string } {
  const q = questionText.toLowerCase();
  const bundle = TRANSLATIONS[language] || TRANSLATIONS.Français;
  const findTopic = (id: string) => bundle.topics.find((t) => t.id === id) || bundle.topics[0];

  if (
    q.includes('tarif') ||
    q.includes('offre') ||
    q.includes('prix') ||
    q.includes('coût') ||
    q.includes('cout') ||
    q.includes('licence') ||
    q.includes('abonnement') ||
    q.includes('forfait') ||
    q.includes('combien') ||
    q.includes('price') ||
    q.includes('pricing') ||
    q.includes('plan') ||
    q.includes('cost') ||
    q.includes('subscription') ||
    q.includes('preis') ||
    q.includes('angebot') ||
    q.includes('kosten') ||
    q.includes('lizenz') ||
    q.includes('preço') ||
    q.includes('preco') ||
    q.includes('plano') ||
    q.includes('custo') ||
    q.includes('precio') ||
    q.includes('tarifa') ||
    q.includes('cuánto') ||
    q.includes('cuanto')
  ) {
    const topic = findTopic('offres-tarifs');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('inscription') ||
    q.includes('déploiement') ||
    q.includes('deploiement') ||
    q.includes('import') ||
    q.includes('migration') ||
    q.includes('démarrer') ||
    q.includes('demarrer') ||
    q.includes('mise en service') ||
    q.includes('onboarding') ||
    q.includes('deploy') ||
    q.includes('setup') ||
    q.includes('excel') ||
    q.includes('registrierung') ||
    q.includes('einführung') ||
    q.includes('adesão') ||
    q.includes('implementação') ||
    q.includes('alta') ||
    q.includes('despliegue')
  ) {
    const topic = findTopic('inscription-deploiement');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('eduxeo') ||
    q.includes('formation') ||
    q.includes('stagiaire') ||
    q.includes('émargement') ||
    q.includes('emargement') ||
    q.includes('certificat') ||
    q.includes('training') ||
    q.includes('trainee') ||
    q.includes('attendance') ||
    q.includes('schulung') ||
    q.includes('teilnehmer') ||
    q.includes('formação') ||
    q.includes('formando') ||
    q.includes('formación') ||
    q.includes('alumno')
  ) {
    const topic = findTopic('extension-eduxeo');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('extincteo') ||
    q.includes('extincteur') ||
    q.includes('incendie') ||
    q.includes('extinguisher') ||
    q.includes('fire') ||
    q.includes('feuerlöscher') ||
    q.includes('brandschutz') ||
    q.includes('extintor')
  ) {
    const topic = findTopic('extension-extincteo');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('ged') ||
    q.includes('ressource') ||
    q.includes('document') ||
    q.includes('notice') ||
    q.includes('manuel') ||
    q.includes('dms') ||
    q.includes('manual') ||
    q.includes('resource') ||
    q.includes('handbuch') ||
    q.includes('dokument') ||
    q.includes('recurso')
  ) {
    const topic = findTopic('ressources-ged');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('portail') ||
    q.includes('extranet') ||
    q.includes('multi-site') ||
    q.includes('portal') ||
    q.includes('kundenportal') ||
    q.includes('multisede')
  ) {
    const topic = findTopic('portail-clients');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('webapp') ||
    q.includes('mobile') ||
    q.includes('smartphone') ||
    q.includes('scan') ||
    q.includes('frais') ||
    q.includes('caisse') ||
    q.includes('barcode') ||
    q.includes('receipt') ||
    q.includes('spesen') ||
    q.includes('móvel') ||
    q.includes('móvil')
  ) {
    const topic = findTopic('webapp-technicien');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('temps réel') ||
    q.includes('temps reel') ||
    q.includes('situation') ||
    q.includes('tv') ||
    q.includes('live') ||
    q.includes('real-time') ||
    q.includes('realtime') ||
    q.includes('echtzeit') ||
    q.includes('tempo real') ||
    q.includes('tiempo real')
  ) {
    const topic = findTopic('situation-temps-reel');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('messagerie') ||
    q.includes('chat') ||
    q.includes('message') ||
    q.includes('discussion') ||
    q.includes('messaging') ||
    q.includes('nachricht') ||
    q.includes('mensage')
  ) {
    const topic = findTopic('messagerie');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('variable') ||
    q.includes('catalogue') ||
    q.includes('modèle') ||
    q.includes('modele') ||
    q.includes('référentiel') ||
    q.includes('referentiel') ||
    q.includes('catalog') ||
    q.includes('katalog') ||
    q.includes('variáveis') ||
    q.includes('catálogo')
  ) {
    const topic = findTopic('variables');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('temps') ||
    q.includes('pointage') ||
    q.includes('heure') ||
    q.includes('paie') ||
    q.includes('pause') ||
    q.includes('time') ||
    q.includes('clock') ||
    q.includes('payroll') ||
    q.includes('timesheet') ||
    q.includes('zeiterfassung') ||
    q.includes('lohn') ||
    q.includes('picagem') ||
    q.includes('fichaje') ||
    q.includes('horario') ||
    q.includes('nómina')
  ) {
    const topic = findTopic('temps');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('stock') ||
    q.includes('inventaire') ||
    q.includes('fournisseur') ||
    q.includes('achat') ||
    q.includes('expédition') ||
    q.includes('expedition') ||
    q.includes('colisage') ||
    q.includes('inventory') ||
    q.includes('warehouse') ||
    q.includes('shipment') ||
    q.includes('lager') ||
    q.includes('bestand') ||
    q.includes('inventário') ||
    q.includes('inventario') ||
    q.includes('almacén')
  ) {
    const topic = findTopic('stocks');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('satisfaction') ||
    q.includes('avis') ||
    q.includes('étoile') ||
    q.includes('etoile') ||
    q.includes('évaluation') ||
    q.includes('evaluation') ||
    q.includes('review') ||
    q.includes('rating') ||
    q.includes('survey') ||
    q.includes('zufriedenheit') ||
    q.includes('bewertung') ||
    q.includes('satisfação') ||
    q.includes('satisfacción')
  ) {
    const topic = findTopic('satisfaction');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('crm') ||
    q.includes('devis') ||
    q.includes('commande') ||
    q.includes('pennylane') ||
    q.includes('relance') ||
    q.includes('prospect') ||
    q.includes('quote') ||
    q.includes('angebot') ||
    q.includes('orçamento') ||
    q.includes('presupuesto')
  ) {
    const topic = findTopic('crm');
    return { topicId: topic.id, answer: topic.answer };
  }

  if (
    q.includes('support') ||
    q.includes('ticket') ||
    q.includes('sav') ||
    q.includes('incident') ||
    q.includes('assistance') ||
    q.includes('qr') ||
    q.includes('kundensupport') ||
    q.includes('störung') ||
    q.includes('suporte') ||
    q.includes('soporte') ||
    q.includes('sat')
  ) {
    const topic = findTopic('support-clients');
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
    q.includes('conformite') ||
    q.includes('traceability') ||
    q.includes('compliance') ||
    q.includes('expiry') ||
    q.includes('rückverfolgbarkeit') ||
    q.includes('konformität') ||
    q.includes('rastreabilidade') ||
    q.includes('trazabilidad')
  ) {
    const topic = findTopic('tracabilite');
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
    q.includes('avisage') ||
    q.includes('route') ||
    q.includes('scheduling') ||
    q.includes('einsatz') ||
    q.includes('touren') ||
    q.includes('rota') ||
    q.includes('ruta')
  ) {
    const topic = findTopic('interventions-fsm');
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
    q.includes('pin') ||
    q.includes('report') ||
    q.includes('cmms') ||
    q.includes('loaner') ||
    q.includes('bericht') ||
    q.includes('ekg') ||
    q.includes('relatório') ||
    q.includes('informe')
  ) {
    const topic = findTopic('rapports-gmao');
    return { topicId: topic.id, answer: topic.answer };
  }

  return {
    topicId: 'tracabilite',
    answer: bundle.fallbackAiAnswer,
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
      min-height: auto;
      padding: 22px 20px 20px !important;
      overflow: hidden;
      flex-shrink: 0;
    }
    #defibeo-vitrine-left .defibeo-left-hero-body {
      margin: 48px 0 72px 0 !important;
      padding-bottom: 0 !important;
    }
    #defibeo-vitrine-left .defibeo-left-columns-svg {
      height: 245px !important;
      min-height: 230px !important;
      max-height: 265px !important;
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
    border-radius: 14px;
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
    border-radius: 14px;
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
    border-radius: 14px;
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
    gap: 6px;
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
    border-radius: 6px;
  }

  .defibeo-header-logo-pill {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 45px;
    padding: 9px 4px;
    margin-left: 0px;
    box-sizing: border-box;
    border-radius: 14px;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.2;
    color: #0b1957;
    background: transparent;
    background-color: transparent;
    border: none;
    box-shadow: none;
    white-space: nowrap;
    transition:
      padding 220ms cubic-bezier(0.22, 1, 0.36, 1),
      margin-left 220ms cubic-bezier(0.22, 1, 0.36, 1),
      background 180ms ease,
      background-color 180ms ease,
      box-shadow 180ms ease;
  }

  .defibeo-ai-input-field-wrap {
    border-radius: 14px;
  }

  @supports (corner-shape: squircle) {
    .defibeo-vitrine-btn-primary,
    .defibeo-vitrine-btn-dark,
    .defibeo-vitrine-btn-lang,
    .defibeo-header-logo-pill,
    .defibeo-ai-input-field-wrap,
    #btn-vitrine-open-login,
    #btn-vitrine-open-contact {
      border-radius: 22px;
      corner-shape: squircle;
    }
  }

  .defibeo-header-logo-link:hover .defibeo-header-logo-pill,
  .defibeo-header-logo-link:active .defibeo-header-logo-pill,
  .defibeo-header-logo-link:focus-visible .defibeo-header-logo-pill {
    padding: 9px 18px;
    margin-left: 5px;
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
      gap: 6px !important;
      align-self: flex-start !important;
    }
    .defibeo-header-logo-img {
      width: 30px !important;
      height: 30px !important;
    }
    .defibeo-header-logo-pill {
      height: 45px !important;
      padding: 9px 4px !important;
      margin-left: 0px !important;
      font-size: 18px !important;
    }
    .defibeo-header-logo-link:hover .defibeo-header-logo-pill,
    .defibeo-header-logo-link:active .defibeo-header-logo-pill,
    .defibeo-header-logo-link:focus-visible .defibeo-header-logo-pill {
      padding: 9px 15px !important;
      margin-left: 4px !important;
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
    }
    #defibeo-hero-title {
      font-size: clamp(2.75rem, 9.6vw, 3.55rem) !important;
      line-height: 1.26 !important;
      margin-bottom: 24px !important;
      text-align: center !important;
    }
    #defibeo-vitrine-left .defibeo-left-hero-body {
      margin: 52px 0 60px 0 !important;
    }
    #defibeo-vitrine-left .defibeo-left-columns-svg {
      height: 235px !important;
      min-height: 220px !important;
      max-height: 250px !important;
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
    .defibeo-vitrine-btn-dark,
    #btn-vitrine-open-contact {
      width: 100% !important;
      height: 45px !important;
      padding: 9px 18px !important;
      font-size: 18px !important;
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

  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>('Français');

  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.Français;

  // Contact form state
  const [contactName, setContactName] = useState<string>('');
  const [contactCompany, setContactCompany] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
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
    loginUrl || 'https://consoledefibeo.deroesch.com/y26m8v105DRSHdatacentersession123ABC';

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

  const handleLanguageChange = useCallback(
    (nextLang: SupportedLanguage) => {
      setSelectedLanguage(nextLang);
      setIsHeroDeleting(false);
      setHeroTypedText('');

      const nextBundle = TRANSLATIONS[nextLang] || TRANSLATIONS.Français;
      if (activePromptQuestion !== null) {
        clearAllAiTimers();
        const matchingTopic =
          nextBundle.topics.find((topic) => topic.id === selectedTopicId) || nextBundle.topics[0];
        setActivePromptQuestion(matchingTopic.defaultQuestion);
        setFullTargetResponse(matchingTopic.answer);
        setTypedResponse(matchingTopic.answer);
        setIsTypingResponse(false);
        setThinkingPhase('done');
      }
    },
    [activePromptQuestion, clearAllAiTimers, selectedTopicId]
  );

  // Hero title looping typewriter effect localized to selectedLanguage
  useEffect(() => {
    const phrases = t.heroTypingPhrases;
    const currentFullPhrase = phrases[heroPhraseIndex % phrases.length];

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
        setHeroPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 160);
    }

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [heroPhraseIndex, heroTypedText, isHeroDeleting, t.heroTypingPhrases]);

  // Trigger an AI question -> "Réflexion…" -> Shrink "Réflexion…" -> Typewriter response
  const askAiQuestion = useCallback(
    (questionText: string, explicitAnswer?: string, explicitTopicId?: string) => {
      const trimmed = questionText.trim();
      if (!trimmed) return;

      clearAllAiTimers();

      const resolved = explicitAnswer
        ? { answer: explicitAnswer, topicId: explicitTopicId || selectedTopicId }
        : buildSimulatedAiResponse(trimmed, selectedLanguage);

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
    [clearAllAiTimers, selectedLanguage, selectedTopicId]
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

    const seoTitle = t.seoTitle;
    const seoDescription = t.seoDescription;
    const seoImage = 'https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-seobanner.png';
    const canonicalHref =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://defibeo.com/publicwebsite';

    document.documentElement.lang = t.htmlLang;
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
    upsertMeta('name', 'keywords', 'Defibeo, logiciel défibrillateur, GMAO, FSM maintenance, infogérance défibrillateurs, GéoDAE, Atlasanté, Eduxeo, Extincteo, Civilprom');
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
  }, [t.htmlLang, t.seoDescription, t.seoTitle]);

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
      aria-label={t.mainAriaLabel}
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
            aria-label={t.logoAriaLabel}
            className="defibeo-header-logo-link"
            style={{
              flexShrink: 0,
            }}
          >
            <span className="defibeo-header-logo-icon-wrap">
              <img
                src="https://civilprom.s3.eu-north-1.amazonaws.com/defibeo2027deroesch-iconlogo.svg"
                alt={t.logoAlt}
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
            <span className="defibeo-header-logo-pill">{t.logoPillText}</span>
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
                aria-label={t.langSelectAriaLabel}
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value as SupportedLanguage)}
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
              id="btn-vitrine-open-login"
              className="defibeo-vitrine-btn-primary defibeo-vitrine-left-focusable"
              aria-label={t.loginButtonAriaLabel}
            >
              <span>{t.loginButtonText}</span>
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
              fontSize: 'clamp(3.05rem, 4.9vw, 4.85rem)',
              lineHeight: 1.24,
              fontWeight: 700,
              color: '#000000',
              margin: '0 0 28px 0',
              letterSpacing: '-0.028em',
            }}
          >
            {t.heroPrefix}{' '}
            <span>
              <span
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, #0055ff 0%, #0284c7 26%, #2dd4bf 50%, #4ade80 74%, #fde047 100%)',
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
                  backgroundColor: '#000000',
                  marginLeft: '2px',
                  marginRight: '1px',
                  verticalAlign: '-0.08em',
                  animation: 'defibeoCursorBlink 0.75s infinite',
                }}
              />
            </span>{' '}
            {t.heroSuffix}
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
              <span>{t.contactButtonText}</span>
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
            <span>{t.footerCopyright}</span>
            <span>Glasgow, G2 7JS, United Kingdom</span>
          </div>
        </footer>
      </section>

      {/* ===================================================================== */}
      {/* COLONNE DROITE : ASSISTANT IA DEFIBEO                                 */}
      {/* ===================================================================== */}
      <section
        id="defibeo-vitrine-right"
        aria-label={t.rightSectionAriaLabel}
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
                {t.thinkingText}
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
                {t.aiInitialTitle}
              </h2>
              <p
                style={{
                  fontSize: '15px',
                  color: '#64748b',
                  margin: 0,
                  lineHeight: 1.45,
                }}
              >
                {t.aiInitialSubtitle}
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
                        {t.newQuestionButtonText}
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
            aria-label={t.topicsGroupAriaLabel}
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
              {t.topicsLabel}
            </span>
            {t.topics.map((topic) => {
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
              {/* Conteneur squircle blanc de saisie (sans icône étoile au début) */}
              <div
                className="defibeo-ai-input-field-wrap"
                style={{
                  flex: '1 1 auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: '#ffffff',
                  padding: '13px 18px 13px 20px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 28px -8px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03)',
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={userQuestionInput}
                  onChange={(e) => setUserQuestionInput(e.target.value)}
                  placeholder={t.inputPlaceholder}
                  aria-label={t.inputAriaLabel}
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
                  aria-label={t.sendButtonAriaLabel}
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
              {t.aiDisclaimer}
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
          aria-label={t.contactButtonText}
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
                  {t.contactSuccessTitle}
                </div>
                <p style={{ fontSize: '16px', color: '#334155', margin: 0, lineHeight: 1.45 }}>
                  {t.contactSuccessMessagePrefix}<strong>contact@defibeo.com</strong>.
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
                    {t.closeButtonText}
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
                      {t.fieldNameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t.fieldNamePlaceholder}
                      className="defibeo-contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                    >
                      {t.fieldCompanyLabel}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={contactCompany}
                      onChange={(e) => setContactCompany(e.target.value)}
                      placeholder={t.fieldCompanyPlaceholder}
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
                      {t.fieldEmailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={t.fieldEmailPlaceholder}
                      className="defibeo-contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                    >
                      {t.fieldPhoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder={t.fieldPhonePlaceholder}
                      className="defibeo-contact-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '5px' }}
                  >
                    {t.fieldMessageLabel}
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
                    placeholder={t.fieldMessagePlaceholder}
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
                  {isSubmittingContact ? t.submittingButtonText : t.submitButtonText}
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
                    {t.otherOptionsLabel}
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
                      'inset 0 3px 4px rgba(255, 255, 255, 0.52), inset 0 -3.5px 5px rgba(135, 14, 108, 0.45), inset 0 0 0 1px rgba(255, 180, 240, 0.35), 0 6px 14px -3px rgba(46, 84, 255, 0.35)',
                  }}
                >
                  {t.closeButtonText}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
