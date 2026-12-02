/**
 * CONFIGURATION GLOBALE — Leslie Cosmétique
 * Toutes les variables {{...}} du cahier des charges sont regroupées ici.
 * Remplacez simplement les valeurs ci-dessous, aucun autre fichier à toucher.
 */
export const site = {
  /**
   * LIENS À RENSEIGNER
   * Remplacez chaque valeur par le lien fourni (https://…).
   * Tant qu'une valeur commence par « # », le bouton correspondant ne mène nulle part.
   */
  links: {
    // {{LIEN_PAIEMENT_FORMATION_LIVE}} — Formation cosmétique capillaire (en direct), 400 € — offre retirée, lien conservé
    payFormationLive: '#lien-paiement-formation-live',
    // {{LIEN_PAIEMENT_GUIDE_RECETTES}} — Guide de mes 10 meilleures recettes capillaires, 55 €
    payGuideRecettes: '#lien-paiement-guide-recettes',
    // {{LIEN_PAIEMENT_GUIDE_FORMULATION}} — Guide numérique de formulation, 48 € (ancien {{LIEN_PAIEMENT_GUIDE}})
    payGuideFormulation: '#lien-paiement-guide',
    // {{LIEN_RESA_COACHING_FORMULATION}} — Coaching Formulation, 60 €.
    // La réservation passe par le calendrier du site ; ce lien sert au bouton « Régler ma séance » affiché après la réservation.
    resaCoachingFormulation: '#lien-resa-coaching-formulation',
    // {{LIEN_RESA_LANCEMENT_MARQUE}} — Consultation Lancement de Marque, 79 € (même fonctionnement que ci-dessus)
    resaLancementMarque: '#lien-resa-lancement-marque',
    // {{LIEN_RESA_AUDIT}} — Audit (appel d'orientation), 30 €, bouton « Réserver mon audit »
    resaAudit: '#lien-resa-audit',
    // {{LIEN_CONTACT}} — bouton « Être prévenue de la prochaine session » une fois les inscriptions closes
    contact: '/contact',

    // Anciens liens, conservés pour les offres masquées (visible: false)
    // {{LIEN_PAIEMENT_FORMATION_CAPILLAIRE}}
    payFormationCapillaire: '#lien-paiement-formation-capillaire',
    // {{LIEN_RESA_COACHING_CAPILLAIRE}}
    resaCoachingCapillaire: '#lien-resa-coaching-capillaire',
  },
  // PAIEMENT MOBILE MONEY : le bouton « Payer par … sur WhatsApp » ouvre une conversation avec ce numéro.
  // {{NUMERO_WHATSAPP}} — format international, chiffres uniquement (ex. 2250700000000). Vide = section Mobile Money masquée.
  whatsapp: '33647426307',
  // Opérateurs affichés dans la fenêtre de paiement (à titre indicatif)
  mobileMoney: ['Orange Money', 'MTN MoMo', 'Wave', 'Moov Money', 'Airtel Money', 'M-Pesa', 'Free Money', 'Autre opérateur'],
  name: 'Leslie Cosmétique',
  // Prénom seul : le nom de famille ne doit apparaître nulle part sur le site.
  founder: 'Leslie',
  monogram: 'LC',
  // {{NOM_DOMAINE}} — sous-domaine provisoire (à changer si un domaine dédié est acheté, ainsi que public/sitemap.xml et public/robots.txt)
  url: 'https://leslie.phoenixpro.fr',
  // {{EMAIL_PRO}}
  email: 'lesliedjomanghi@gmail.com',
  // {{LIENS}} réseaux sociaux
  social: {
    tiktok: 'https://www.tiktok.com/@leslivoirienne',
    instagram: 'https://www.instagram.com/leslivoirienne/',
  },
  // Calendrier de réservation des coachings (heures en UTC, affichées dans l'heure locale du visiteur)
  booking: {
    weekdays: [1, 2, 3, 4, 5, 6],
    slotsUtc: ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30'],
    minDaysAhead: 1,
    maxDaysAhead: 60,
  },
  // Pré-commande : passer à true pour activer le mode pré-commande
  // sur l'ancienne Formation Produits Capillaires (masquée). {{REMISE}} = texte de la réduction.
  preorder: {
    active: false,
    discount: '−20 %',
  },
  // PROMOTION (prix barrés sur toutes les offres + bandeau défilant en haut du site).
  // Prix payé = prix de l'offre (inchangé). Prix barré = prix ÷ (1 − remise), arrondi à l'euro.
  // Pour tout retirer : passer `active` à false.
  promo: {
    active: true,
    percent: 30,
    // Bandeau défilant tout en haut du site : passer `showBanner` à true pour le réafficher (texte ci-dessous).
    showBanner: false,
    banner: 'Offre Black Friday — −30 % sur toutes les offres et tous les services',
  },
  // Pop-up d'information sur la formation en direct — désactivé (formation retirée du site).
  urgency: {
    active: false,
  },
  // FAQ (réponses communes à l'accueil et aux pages d'offres)
  faq: {
    paiement: 'Par carte bancaire, via le paiement sécurisé Stripe, ou par Mobile Money (Orange Money, MTN MoMo, Wave…) : dans ce cas, vous êtes guidée sur WhatsApp. Pour les guides, le téléchargement est disponible dès le paiement validé.',
    prerequis: 'Aucun prérequis : les guides et les coachings sont pensés pour les débutantes comme pour celles qui formulent déjà. Tout est expliqué pas à pas, du matériel aux dosages. Il vous faudra simplement un petit équipement de base (balance de précision, bain-marie, mixeur…), détaillé dans chaque guide.',
    acces: "Sans limite de durée : le guide est un fichier PDF que vous téléchargez dès le paiement validé, et il vous appartient. Le lien de téléchargement reste actif 7 jours : pensez à enregistrer le fichier sur votre téléphone ou votre ordinateur.",
  },
} as const;

/** Vrai si le lien a été renseigné (n'est plus un emplacement « #… »). */
export const isLinkSet = (link: string) => !link.startsWith('#');
