// Version française (Canada) de la page d'accueil.
// TODO: DRAFT translation. Have a fluent French (Québec) speaker review it before launch,
// especially the medical wording (check results) and the check names.
// " " = non-breaking space (before ":" and inside « », as French typography requires).

import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Little Angel Medical — Votre enfant est malade. Sachez quoi faire ensuite.",
    description:
      "LAM utilise l'appareil photo et le micro de votre téléphone pour vérifier la gorge, la forme de la tête, la toux de votre enfant et plus encore, puis vous aide à choisir la prochaine étape. Pour les enfants de 0 à 9 ans, sur iPhone.",
  },

  common: {
    logoAlt: "Little Angel Medical",
    homeAria: "Accueil de Little Angel Medical",
    appStoreAria: "Télécharger LAM dans l'App Store",
    appStoreSmall: "Télécharger dans",
    appStoreName: "l'App Store",
    languageAria: "Langue",
    backToTop: "Retour en haut",
  },

  links: {
    home: "Accueil",
    app: "L'application",
    checks: "Vérifications",
    throatCheck: "Vérification de la gorge",
    headCheck: "Vérification de la tête",
    coughCheck: "Vérification de la toux",
    skinCheck: "Vérification de la peau",
    vitalsCheck: "Vérification des signes vitaux",
    about: "À propos",
    blog: "Blogue",
    faq: "FAQ",
    ambassadors: "Ambassadeurs",
    contact: "Nous joindre",
    partners: "Partenaires",
    investors: "Investisseurs",
    privacy: "Avis de confidentialité",
    terms: "Conditions d'utilisation",
  },

  header: {
    mainNavAria: "Principal",
    mobileNavAria: "Mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },

  hero: {
    title: { text: "Votre enfant est malade. ", hl: "Sachez quoi faire ensuite." },
    lead: "LAM utilise l'appareil photo et le micro de votre téléphone pour vérifier la gorge, la forme de la tête, la toux de votre enfant et plus encore, puis vous donne de l'information pour guider votre prochaine étape : ce qui peut être surveillé en toute sécurité à la maison, et ce qui pourrait nécessiter un médecin.",
    rotator: {
      prefix: "LAM vérifie ",
      words: ["la gorge", "la forme de la tête", "la toux", "la peau", "les signes vitaux"],
      suffix: " de votre enfant",
    },
    howLink: "Voir comment ça fonctionne",
    note: "Pour les enfants de 0 à 9 ans. Offert sur iPhone.",
    photoAlt: "Une mère et son bébé souriant à l'appareil photo",
    phone: {
      title: "Résultat : gorge",
      child: "Emma, 5 ans · aujourd'hui",
      alertTitle: "Un test de streptocoque chez le médecin pourrait être utile",
      alertBody: "Certains signes sur l'image de la gorge pourraient correspondre à un streptocoque. Un test peut le confirmer.",
      label: "À noter",
      bullets: ["Amygdales rouges et enflées", "Fièvre, aucune toux signalée"],
      button: "Partager avec votre médecin",
      fineprint: "Information seulement. Pas un diagnostic.",
    },
  },

  proof: {
    downloads: "Téléchargé par plus de 10 000 familles",
    builtBy: "Conçu par des médecins, des ingénieurs et des parents",
  },

  video: {
    title: "Découvrez LAM en action",
    intro: "Un bref aperçu de la façon dont les parents utilisent LAM quand leur enfant est malade.",
    posterAlt: "Affiche de la vidéo : des parents tenant leur bébé",
    playAria: "Lire la vidéo explicative de LAM pour les parents",
    captions: "Sous-titres offerts en anglais et en français.",
    transcript: "Lire la transcription",
  },

  how: {
    eyebrow: "Comment ça fonctionne",
    title: { text: "De « est-ce normal? » à ", hl: "une prochaine étape claire" },
    stepsAria: "Comment LAM fonctionne, étape par étape",
    stepLabel: "Étape {n}",
    steps: [
      {
        title: "Dites à LIA ce qui se passe.",
        body: "Répondez à quelques questions rapides sur les symptômes, comme si vous textiez une infirmière en pédiatrie.",
        screenAlt: "Application LAM : conversation avec LIA au sujet des symptômes d'un enfant",
        photoAlt: "Une mère réconfortant son tout-petit malade sur le canapé",
      },
      {
        title: "Faites une vérification guidée.",
        body: "L'application vous guide pour faire une courte vidéo ou un enregistrement, et vous indique si elle voit ou entend quelque chose qui pourrait valoir la peine d'être vérifié.",
        screenAlt: "Application LAM : vérification guidée de la gorge avec l'appareil photo",
        photoAlt: "Une mère prenant soin de sa jeune fille",
      },
      {
        title: "Obtenez des conseils pour la suite.",
        body: "De l'information pour vous aider à choisir entre les soins à la maison, un appel à votre médecin ou une consultation. Partagez les résultats avec votre médecin en un seul geste.",
        screenAlt: "Application LAM : résultat de la vérification de la gorge avec le bouton pour expliquer le résultat",
        photoAlt: "Des parents et leur bébé discutant avec un médecin souriant",
      },
      {
        title: "Tenez un historique de santé.",
        body: "Chaque épisode de maladie est consigné dans l'historique de santé personnalisé de votre enfant. Il est donc facile de revenir en arrière, de repérer des tendances et de voir comment sa santé évolue au fil du temps.",
        screenAlt: "Application LAM : historique de santé de l'enfant",
        photoAlt: "Une mère, sa fille et le grand-père souriants, se sentant mieux",
      },
    ],
  },

  checks: {
    title: { text: "Des vérifications pour ", hl: "les inquiétudes les plus courantes" },
    ribbonAria: "Vérifications offertes dans l'application LAM",
    learnMore: "En savoir plus →",
    seeAll: "Voir toutes les vérifications (toux, peau, signes vitaux) →",
    throat: {
      ages: "3 à 9 ans",
      body: "Mal de gorge? Obtenez de l'information pour savoir si cela ressemble plutôt à un simple rhume, ou s'il pourrait valoir la peine de consulter un médecin pour un test de streptocoque.",
      alt: "Une mère serrant sa petite fille dans ses bras",
    },
    head: {
      ages: "0 à 12 mois",
      body: "Une zone aplatie vous inquiète? Suivez la forme de la tête de votre bébé semaine après semaine et voyez quand il pourrait être utile d'en parler à un spécialiste.",
      alt: "La main d'un bébé tenant le pouce d'un parent",
    },
  },

  why: {
    title: "Pourquoi les parents utilisent LAM",
    photoAlt: "Des parents câlinant leur bébé",
    reasons: [
      {
        title: "Moins d'incertitude au milieu de la nuit.",
        body: "Des conseils sur les prochaines étapes quand votre enfant est malade et que la clinique est fermée.",
      },
      {
        title: "Plus qu'une recherche de symptômes.",
        body: "Google et les robots conversationnels ne peuvent pas voir votre enfant. LAM vérifie la gorge, la forme de la tête, la toux et plus encore, directement sur votre téléphone.",
      },
      {
        title: "Un dossier de santé qui vous suit.",
        body: "Chaque vérification est enregistrée dans l'historique de santé de votre enfant, pour que votre médecin ait une vue d'ensemble.",
      },
      {
        title: "Conçu par des médecins et des parents.",
        body: "Développé par des médecins, des ingénieurs et des parents qui savent ce que sont ces nuits de maladie.",
      },
    ],
  },

  testimonials: {
    title: "Ce que disent les parents",
    listAria: "Avis de parents",
    dotsAria: "Choisir un avis",
    dotLabel: "Afficher l'avis {n} sur {total}",
    items: [
      { quote: "[Avis réel et autorisé de l'App Store]", author: "[Prénom], [Ville]" },
      { quote: "[Avis réel et autorisé de l'App Store]", author: "[Prénom], [Ville]" },
      { quote: "[Avis réel et autorisé de l'App Store]", author: "[Prénom], [Ville]" },
    ],
  },

  privacy: {
    title: "Les données de votre enfant vous appartiennent",
    body: "Les données de votre enfant sont chiffrées, jamais vendues et jamais partagées avec des annonceurs. Vous pouvez les supprimer en tout temps.",
    link: "Découvrir notre approche de confidentialité",
  },

  cta: {
    title: { text: "La tranquillité d'esprit, ", hl: "dans votre poche." },
    partnersText: "Vous êtes une ligne infirmière, une clinique ou une entreprise de soins virtuels?",
    partnersLink: "Visitez la page Partenaires",
    photoAlt: "Des parents et leur fille souriant ensemble, se sentant mieux",
  },

  appPage: {
    meta: {
      title: "L'application LAM : clavardage, vérifications et suivis",
      description:
        "Un clavardage sur les symptômes, des vérifications guidées et un historique de santé réunis dans une application, pour savoir quoi surveiller à la maison et quand consulter.",
    },
    hero: {
      title: { text: "Une application pour les moments ", hl: "où vous hésitez." },
      lead: "L'application LAM réunit un clavardage sur les symptômes, des vérifications guidées avec votre téléphone et des outils de suivi pour les enfants de 0 à 9 ans. Elle vous donne de l'information sur ce qui pourrait être surveillé en toute sécurité à la maison, et sur ce qui pourrait être plus préoccupant et justifier une consultation médicale. Elle ne remplace pas votre médecin.",
      checksLink: "Voir les vérifications",
      photoAlt: "Un père qui rit pendant que son jeune fils le serre dans ses bras",
      screenAlt:
        "Écran Health Check de l'application LAM : un bilan de santé complet avec un bouton pour commencer, puis la liste des vérifications : signes vitaux, tête, toux, peau et gorge",
    },
    checks: {
      eyebrow: "Vérifications",
      title: { text: "Cinq vérifications guidées, ", hl: "sur votre téléphone" },
      cough: {
        ages: "0 à 9 ans",
        body: "Enregistrez la toux de votre enfant et obtenez des conseils pour savoir si elle pourrait nécessiter l'attention d'un médecin.",
      },
      skin: {
        ages: "0 à 9 ans",
        body: "Prenez une photo d'une éruption cutanée et obtenez des conseils pour savoir s'il vaudrait la peine de la faire examiner.",
      },
      vitals: {
        ages: "12 mois et plus",
        body: "Mesurez la fréquence cardiaque et la fréquence respiratoire de votre enfant avec l'appareil photo et le flash de votre téléphone.",
      },
      photoAlts: {
        throat: "Un père tend un mouchoir à son jeune enfant au lit",
        head: "Un père embrasse la main de son nouveau-né",
        cough: "Une mère réconforte son jeune enfant endormi sur le canapé",
        skin: "Une fillette souriante qui marche à quatre pattes",
        vitals: "Une mère prend la température de sa jeune fille",
      },
      note: "Toutes les vérifications donnent de l'information pour vous aider à choisir la prochaine étape. Elles ne posent pas de diagnostic.",
    },
    included: {
      title: "Également inclus",
      screenAlt:
        "Écran d'accueil de l'application LAM : une mise à jour de l'historique de santé, les boutons de vérification de la santé et des symptômes, et le suivi de la croissance (taille, poids et tête)",
      items: [
        {
          name: "LIA, clavardage de triage",
          title: "Comme texter une infirmière en pédiatrie, en tout temps.",
          body: "LIA pose les questions qu'une infirmière de triage poserait, selon l'âge et les antécédents de votre enfant, et vous indique une prochaine étape claire. Elle fonctionne avec chaque vérification pour préciser le résultat.",
          note: "LIA ne pose pas de diagnostic. En cas d'urgence, composez le 911.",
        },
        {
          name: "Outils de suivi",
          title: "Tout au même endroit.",
          body: "Suivi de la croissance, des étapes de développement, du temps sur le ventre et des médicaments. Chaque vérification est enregistrée automatiquement pour montrer à votre médecin comment les choses ont évolué.",
          note: "",
        },
        {
          name: "Historique de santé",
          title: "Partagez avec votre médecin en un geste.",
          body: "Chaque épisode de maladie est consigné dans l'historique de santé personnalisé de votre enfant, pour revenir en arrière et repérer les tendances facilement. Envoyez un résumé à votre médecin en un seul geste.",
          note: "",
        },
      ],
    },
  },

  footer: {
    tagline: "Des conseils pour les parents quand leur enfant est malade, pour les enfants de 0 à 9 ans.",
    explore: "Explorer",
    company: "Entreprise",
    offices: "Bureaux",
    officeList: [
      "Montréal — 1155, rue Metcalfe, bureau 1588, Montréal (Québec) H3B 2V6",
      "Miami — 1395 Brickell Ave., Suite 800, Miami, FL 33131",
    ],
    socialAria: "Réseaux sociaux",
    otherLanguage: "English",
    copyright: "© 2026 Little Angel Medical. Tous droits réservés.",
  },
};

export default fr;
